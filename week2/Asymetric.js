//Import Solana library for generating key pair 
import { Keypair } from "@solana/web3.js";
import nacl from "tweetnacl";
const generatedKeyPair=Keypair.generate()
console.log("Public key ",generatedKeyPair.publicKey.toBase58())
console.log("Private key ",generatedKeyPair.secretKey)
//Data 
const data=new TextEncoder().encode("Hello")
console.log(data)
//Sign the msg using naat 

    
    const signature =nacl.sign.detached(data,generatedKeyPair.secretKey)
    console.log(signature)


const result =nacl.sign.detached.verify(
    data,
    signature,
    generatedKeyPair.publicKey.toBytes()
)
console.log(result)