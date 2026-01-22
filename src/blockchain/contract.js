import { ethers } from "ethers";
import abi from "./CertificateABI";

export const CONTRACT_ADDRESS =
  "0xc10655fC55dA8e59B264a914165BeeBa8B15d395";

export async function getReadContract() {
  if (!window.ethereum) throw new Error("Metamask not installed");

  const provider = new ethers.BrowserProvider(window.ethereum);
  return new ethers.Contract(CONTRACT_ADDRESS, abi, provider);
}

export async function getWriteContract() {
  if (!window.ethereum) throw new Error("Metamask not installed");

  const provider = new ethers.BrowserProvider(window.ethereum);
  const signer = await provider.getSigner();
  return new ethers.Contract(CONTRACT_ADDRESS, abi, signer);
}