// Mock IPFS Service for AgriTrade Hackathon
// In a real app, this would use @pinata/sdk or ipfs-http-client

class IpfsService {
    async pinMetadata(data) {
        console.log("Pinning to IPFS:", data);
        // Returns a mock CID
        const mockCID = "Qm" + Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
        return mockCID;
    }

    async pinFile(fileBuffer) {
        console.log("Pinning file to IPFS...");
        const mockCID = "QmFile" + Math.random().toString(36).substring(2, 15);
        return mockCID;
    }
}

module.exports = new IpfsService();
