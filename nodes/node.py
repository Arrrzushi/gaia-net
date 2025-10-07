"""
GaiaNet Environmental Data Collector Node

This script runs continuously, collecting environmental data from APIs
and sending it to the GaiaNet backend. Optionally logs data hashes to blockchain.

Features:
- Fetches temperature, humidity, air quality
- Sends data to backend every 10-20 seconds
- Optional blockchain logging (Polygon testnet)
- Fully configurable via environment variables
"""

import os
import time
import json
import hashlib
import requests
from datetime import datetime
from typing import Dict, Optional
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# Configuration
NODE_ID = os.getenv("NODE_ID", "node_1")
LOCATION = os.getenv("LOCATION", "New York")
LATITUDE = float(os.getenv("LATITUDE", "40.7128"))
LONGITUDE = float(os.getenv("LONGITUDE", "-74.0060"))
BACKEND_URL = os.getenv("BACKEND_URL", "http://localhost:8000")
OPENWEATHER_API_KEY = os.getenv("OPENWEATHER_API_KEY", "")
AIRVISUAL_API_KEY = os.getenv("AIRVISUAL_API_KEY", "")
BLOCKCHAIN_ENABLED = os.getenv("BLOCKCHAIN_ENABLED", "false").lower() == "true"
UPDATE_INTERVAL = int(os.getenv("UPDATE_INTERVAL", "15"))  # seconds

# Blockchain config (optional)
CONTRACT_ADDRESS = os.getenv("CONTRACT_ADDRESS", "")
PRIVATE_KEY = os.getenv("PRIVATE_KEY", "")
RPC_URL = os.getenv("RPC_URL", "https://rpc-mumbai.maticvigil.com")

# Web3 setup (only if blockchain enabled)
if BLOCKCHAIN_ENABLED:
    try:
        from web3 import Web3
        w3 = Web3(Web3.HTTPProvider(RPC_URL))
        print(f"✅ Blockchain enabled - Connected: {w3.is_connected()}")
    except Exception as e:
        print(f"⚠️  Blockchain import failed: {e}")
        BLOCKCHAIN_ENABLED = False


class EnvironmentalDataCollector:
    """Collects environmental data from various APIs"""
    
    def __init__(self):
        self.node_id = NODE_ID
        self.location = LOCATION
        self.latitude = LATITUDE
        self.longitude = LONGITUDE
        print(f"🌍 Initializing GaiaNet Node: {self.node_id}")
        print(f"📍 Location: {self.location} ({self.latitude}, {self.longitude})")
    
    def fetch_weather_data(self) -> Dict:
        """
        Fetch weather data from OpenWeatherMap API
        Returns temperature (°C) and humidity (%)
        """
        try:
            if not OPENWEATHER_API_KEY:
                # Return mock data if no API key
                print("⚠️  No OpenWeatherMap API key - using mock data")
                return {
                    "temperature": 20 + (hash(str(time.time())) % 10),
                    "humidity": 50 + (hash(str(time.time())) % 30),
                    "description": "Partly Cloudy (Mock)"
                }
            
            url = f"https://api.openweathermap.org/data/2.5/weather"
            params = {
                "lat": self.latitude,
                "lon": self.longitude,
                "appid": OPENWEATHER_API_KEY,
                "units": "metric"
            }
            
            response = requests.get(url, params=params, timeout=10)
            response.raise_for_status()
            data = response.json()
            
            return {
                "temperature": data["main"]["temp"],
                "humidity": data["main"]["humidity"],
                "description": data["weather"][0]["description"]
            }
        except Exception as e:
            print(f"❌ Error fetching weather data: {e}")
            # Return mock data on error
            return {
                "temperature": 20.0,
                "humidity": 60,
                "description": "Unknown (Error)"
            }
    
    def fetch_air_quality(self) -> int:
        """
        Fetch air quality index from IQAir AirVisual API
        Returns AQI (0-500, lower is better)
        """
        try:
            if not AIRVISUAL_API_KEY:
                # Return mock data if no API key
                print("⚠️  No AirVisual API key - using mock data")
                return 50 + (hash(str(time.time())) % 50)
            
            url = f"http://api.airvisual.com/v2/nearest_city"
            params = {
                "lat": self.latitude,
                "lon": self.longitude,
                "key": AIRVISUAL_API_KEY
            }
            
            response = requests.get(url, params=params, timeout=10)
            response.raise_for_status()
            data = response.json()
            
            return data["data"]["current"]["pollution"]["aqius"]
        except Exception as e:
            print(f"❌ Error fetching air quality: {e}")
            # Return mock data on error
            return 75
    
    def collect_data(self) -> Dict:
        """
        Collect all environmental data
        Returns a complete data payload
        """
        print(f"\n🔄 Collecting data from {self.location}...")
        
        # Fetch weather data
        weather = self.fetch_weather_data()
        
        # Fetch air quality
        air_quality = self.fetch_air_quality()
        
        # Construct payload
        payload = {
            "node_id": self.node_id,
            "location": self.location,
            "latitude": self.latitude,
            "longitude": self.longitude,
            "temperature": round(weather["temperature"], 2),
            "humidity": weather["humidity"],
            "air_quality": air_quality,
            "description": weather.get("description", ""),
            "timestamp": int(time.time())
        }
        
        print(f"📊 Data: {payload['temperature']}°C, {payload['humidity']}% humidity, AQI: {payload['air_quality']}")
        
        return payload
    
    def send_to_backend(self, data: Dict) -> bool:
        """
        Send collected data to GaiaNet backend
        Returns True on success, False on failure
        """
        try:
            url = f"{BACKEND_URL}/data"
            response = requests.post(url, json=data, timeout=10)
            response.raise_for_status()
            print(f"✅ Data sent to backend: {response.status_code}")
            return True
        except Exception as e:
            print(f"❌ Error sending to backend: {e}")
            return False
    
    def hash_data(self, data: Dict) -> str:
        """
        Create SHA-256 hash of data for blockchain logging
        """
        data_string = json.dumps(data, sort_keys=True)
        return hashlib.sha256(data_string.encode()).hexdigest()
    
    def log_to_blockchain(self, data: Dict) -> Optional[str]:
        """
        Log data hash to blockchain smart contract
        Returns transaction hash on success, None on failure
        """
        if not BLOCKCHAIN_ENABLED:
            return None
        
        try:
            data_hash = self.hash_data(data)
            print(f"🔗 Logging to blockchain: {data_hash[:16]}...")
            
            # Smart contract ABI (LogData event)
            contract_abi = [
                {
                    "inputs": [
                        {"internalType": "string", "name": "_nodeId", "type": "string"},
                        {"internalType": "string", "name": "_dataHash", "type": "string"}
                    ],
                    "name": "logData",
                    "outputs": [],
                    "stateMutability": "nonpayable",
                    "type": "function"
                }
            ]
            
            contract = w3.eth.contract(address=CONTRACT_ADDRESS, abi=contract_abi)
            
            # Build transaction
            account = w3.eth.account.from_key(PRIVATE_KEY)
            nonce = w3.eth.get_transaction_count(account.address)
            
            txn = contract.functions.logData(
                self.node_id,
                data_hash
            ).build_transaction({
                'from': account.address,
                'nonce': nonce,
                'gas': 200000,
                'gasPrice': w3.eth.gas_price
            })
            
            # Sign and send
            signed_txn = account.sign_transaction(txn)
            tx_hash = w3.eth.send_raw_transaction(signed_txn.rawTransaction)
            
            print(f"✅ Blockchain TX: {tx_hash.hex()}")
            return tx_hash.hex()
            
        except Exception as e:
            print(f"❌ Blockchain logging failed: {e}")
            return None
    
    def run(self):
        """
        Main loop - collect and send data continuously
        """
        print(f"\n🚀 GaiaNet Node {self.node_id} is running!")
        print(f"⏱️  Update interval: {UPDATE_INTERVAL} seconds")
        print(f"🔗 Backend: {BACKEND_URL}")
        print(f"⛓️  Blockchain: {'Enabled' if BLOCKCHAIN_ENABLED else 'Disabled'}")
        print("\n" + "="*60 + "\n")
        
        while True:
            try:
                # Collect environmental data
                data = self.collect_data()
                
                # Send to backend
                success = self.send_to_backend(data)
                
                # Optionally log to blockchain
                if success and BLOCKCHAIN_ENABLED:
                    self.log_to_blockchain(data)
                
                # Wait before next collection
                print(f"⏳ Waiting {UPDATE_INTERVAL} seconds...")
                time.sleep(UPDATE_INTERVAL)
                
            except KeyboardInterrupt:
                print("\n\n⛔ Shutting down node...")
                break
            except Exception as e:
                print(f"❌ Unexpected error: {e}")
                time.sleep(UPDATE_INTERVAL)


def main():
    """Entry point"""
    collector = EnvironmentalDataCollector()
    collector.run()


if __name__ == "__main__":
    main()

