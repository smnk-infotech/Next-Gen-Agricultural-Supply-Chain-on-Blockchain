// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract AgriTrade {
    struct Produce {
        uint256 id;
        string name;
        uint256 quantity;
        uint256 price; // in wei
        address payable farmer;
        address owner;
        string ipfsHash; // certificate/image
        string status; // "Harvested", "In Transit", "Received", "Sold"
        string waterUsage;
        string carbonFootprint;
    }

    struct Trace {
        uint256 produceId;
        address actor;
        string action; // "Registered", "Transferred", "Sold"
        uint256 timestamp;
    }

    uint256 public produceCount = 0;
    mapping(uint256 => Produce) public products;
    mapping(uint256 => Trace[]) public productHistory;

    event ProduceRegistered(uint256 id, string name, address indexed farmer);
    event OwnershipTransferred(uint256 id, address indexed oldOwner, address indexed newOwner, string status);

    // Register new produce (Farmer)
    function registerProduce(
        string memory _name, 
        uint256 _quantity, 
        uint256 _price, 
        string memory _ipfsHash,
        string memory _waterUsage,
        string memory _carbonFootprint
    ) public {
        produceCount++;
        products[produceCount] = Produce(
            produceCount,
            _name,
            _quantity,
            _price,
            payable(msg.sender),
            msg.sender,
            _ipfsHash,
            "Harvested",
            _waterUsage,
            _carbonFootprint
        );
        
        _addTrace(produceCount, msg.sender, "Registered - Harvested by Farmer");
        emit ProduceRegistered(produceCount, _name, msg.sender);
    }

    // Transfer ownership (Distributor/Retailer)
    function transferOwnership(uint256 _id, address _newOwner, string memory _newStatus) public {
        RequireOwner(_id);
        address oldOwner = products[_id].owner;
        products[_id].owner = _newOwner;
        products[_id].status = _newStatus;
        
        _addTrace(_id, msg.sender, string(abi.encodePacked("Transferred to ", _toAsciiString(_newOwner))));
        emit OwnershipTransferred(_id, oldOwner, _newOwner, _newStatus);
    }

    // Purchase by consumer (Final/Retail) - simplifed
    function purchaseProduce(uint256 _id) public payable {
        RequireOwner(_id);
        require(msg.value >= products[_id].price, "Insufficient funds");
        
        address payable seller = payable(products[_id].owner);
        seller.transfer(msg.value);
        
        products[_id].owner = msg.sender;
        products[_id].status = "Sold to Consumer";
        
        _addTrace(_id, msg.sender, "Purchased by Consumer");
        emit OwnershipTransferred(_id, seller, msg.sender, "Sold");
    }

    // Helper: Add trace
    function _addTrace(uint256 _id, address _actor, string memory _action) internal {
        productHistory[_id].push(Trace(_id, _actor, _action, block.timestamp));
    }

    // Helper: Get Trace count
    function getTraceHistory(uint256 _id) public view returns (Trace[] memory) {
        return productHistory[_id];
    }
    
    function RequireOwner(uint256 _id) internal view {
        require(products[_id].owner == msg.sender, "Not authorized");
    }

    // Utilities
    function _toAsciiString(address x) internal pure returns (string memory) {
        bytes memory s = new bytes(40);
        for (uint i = 0; i < 20; i++) {
            bytes1 b = bytes1(uint8(uint(uint160(x)) / (2**(8*(19 - i)))));
            bytes1 hi = bytes1(uint8(b) / 16);
            bytes1 lo = bytes1(uint8(b) - 16 * uint8(hi));
            s[2*i] = char(hi);
            s[2*i+1] = char(lo);            
        }
        return string(s);
    }

    function char(bytes1 b) internal pure returns (bytes1 c) {
        if (uint8(b) < 10) return bytes1(uint8(b) + 0x30);
        else return bytes1(uint8(b) + 0x57);
    }
}
