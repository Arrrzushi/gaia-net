// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/**
 * @title DataLogger
 * @dev Smart contract for logging GaiaNet environmental data hashes on blockchain
 * 
 * This contract stores immutable records of environmental data readings,
 * allowing nodes to prove data integrity and timestamp their measurements.
 * 
 * Features:
 * - Log data hashes with timestamps
 * - Query by node ID or timestamp
 * - Immutable audit trail
 * - Gas-optimized storage
 */

contract DataLogger {
    
    /// @dev Structure to store a data reading
    struct DataRecord {
        string nodeId;          // Node identifier
        string dataHash;        // SHA-256 hash of the data
        uint256 timestamp;      // Block timestamp
        uint256 blockNumber;    // Block number for reference
    }
    
    /// @dev All data records (sequential)
    DataRecord[] public records;
    
    /// @dev Mapping: node ID => array of record indices
    mapping(string => uint256[]) public nodeRecords;
    
    /// @dev Total records logged
    uint256 public totalRecords;
    
    /// @dev Contract owner (for potential upgrades/admin functions)
    address public owner;
    
    /// @dev Events
    event DataLogged(
        uint256 indexed recordId,
        string nodeId,
        string dataHash,
        uint256 timestamp,
        uint256 blockNumber
    );
    
    event OwnershipTransferred(
        address indexed previousOwner,
        address indexed newOwner
    );
    
    /// @dev Constructor
    constructor() {
        owner = msg.sender;
    }
    
    /// @dev Modifier to restrict to owner
    modifier onlyOwner() {
        require(msg.sender == owner, "Only owner can call this function");
        _;
    }
    
    /**
     * @dev Log a new data reading
     * @param _nodeId Unique identifier for the node
     * @param _dataHash SHA-256 hash of the environmental data
     * @return recordId The ID of the newly created record
     */
    function logData(
        string memory _nodeId,
        string memory _dataHash
    ) external returns (uint256) {
        require(bytes(_nodeId).length > 0, "Node ID cannot be empty");
        require(bytes(_dataHash).length > 0, "Data hash cannot be empty");
        
        // Create new record
        DataRecord memory newRecord = DataRecord({
            nodeId: _nodeId,
            dataHash: _dataHash,
            timestamp: block.timestamp,
            blockNumber: block.number
        });
        
        // Store record
        records.push(newRecord);
        uint256 recordId = records.length - 1;
        
        // Update node mapping
        nodeRecords[_nodeId].push(recordId);
        
        // Update counter
        totalRecords++;
        
        // Emit event
        emit DataLogged(
            recordId,
            _nodeId,
            _dataHash,
            block.timestamp,
            block.number
        );
        
        return recordId;
    }
    
    /**
     * @dev Get a specific record by ID
     * @param _recordId The record ID to retrieve
     * @return Record data
     */
    function getRecord(uint256 _recordId) 
        external 
        view 
        returns (
            string memory nodeId,
            string memory dataHash,
            uint256 timestamp,
            uint256 blockNumber
        ) 
    {
        require(_recordId < records.length, "Record does not exist");
        
        DataRecord memory record = records[_recordId];
        return (
            record.nodeId,
            record.dataHash,
            record.timestamp,
            record.blockNumber
        );
    }
    
    /**
     * @dev Get all record IDs for a specific node
     * @param _nodeId The node identifier
     * @return Array of record IDs
     */
    function getNodeRecordIds(string memory _nodeId) 
        external 
        view 
        returns (uint256[] memory) 
    {
        return nodeRecords[_nodeId];
    }
    
    /**
     * @dev Get the count of records for a specific node
     * @param _nodeId The node identifier
     * @return Number of records
     */
    function getNodeRecordCount(string memory _nodeId) 
        external 
        view 
        returns (uint256) 
    {
        return nodeRecords[_nodeId].length;
    }
    
    /**
     * @dev Get recent records (last N records)
     * @param _count Number of recent records to retrieve
     * @return Array of recent records
     */
    function getRecentRecords(uint256 _count) 
        external 
        view 
        returns (DataRecord[] memory) 
    {
        require(_count > 0, "Count must be greater than 0");
        
        uint256 actualCount = _count > records.length ? records.length : _count;
        DataRecord[] memory recentRecords = new DataRecord[](actualCount);
        
        uint256 startIndex = records.length - actualCount;
        for (uint256 i = 0; i < actualCount; i++) {
            recentRecords[i] = records[startIndex + i];
        }
        
        return recentRecords;
    }
    
    /**
     * @dev Transfer ownership (for upgrades or transfer)
     * @param _newOwner Address of new owner
     */
    function transferOwnership(address _newOwner) external onlyOwner {
        require(_newOwner != address(0), "New owner cannot be zero address");
        
        address oldOwner = owner;
        owner = _newOwner;
        
        emit OwnershipTransferred(oldOwner, _newOwner);
    }
    
    /**
     * @dev Get contract statistics
     * @return Total records, total nodes
     */
    function getStats() 
        external 
        view 
        returns (uint256 totalRecordsCount) 
    {
        return totalRecords;
    }
}

