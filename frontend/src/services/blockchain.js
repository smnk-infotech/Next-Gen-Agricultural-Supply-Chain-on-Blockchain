import { ethers } from 'ethers';
import AgriTradeArtifact from '../artifacts/contracts/AgriTrade.sol/AgriTrade.json';
// We will load the address from config if valid, else placeholder
import { CONTRACT_ADDRESS } from '../config/contract';

const getEthereumObject = () => window.ethereum;

export const connectWallet = async () => {
    try {
        const ethereum = getEthereumObject();
        if (!ethereum) {
            alert("Please install MetaMask!");
            return null;
        }
        const accounts = await ethereum.request({ method: "eth_requestAccounts" });
        return accounts[0];
    } catch (error) {
        console.error(error);
        return null;
    }
};

export const getContract = async () => {
    const ethereum = getEthereumObject();
    if (ethereum) {
        const provider = new ethers.BrowserProvider(ethereum);
        const signer = await provider.getSigner();
        // Ensure CONTRACT_ADDRESS is set, otherwise this will fail
        if (!CONTRACT_ADDRESS) {
            console.error("Contract address is missing");
            return null;
        }
        return new ethers.Contract(CONTRACT_ADDRESS, AgriTradeArtifact.abi, signer);
    }
    return null;
};
