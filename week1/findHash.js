const crypto = require("crypto")
// const hash =crypto.createHash("sha256").update("helloWorld").digest("hex")
// console.log(hash)


//Now predict the hash that start with 5 zeroes
function findHash(prefix){
    let input =0;
    while(true)
    {
        let stringinput="100xdevs"+input.toString();
        let hashValue=crypto.createHash("sha256").update(stringinput).digest("hex")
        if (hashValue.startsWith(prefix)){
            return{input:stringinput,hashValue:hashValue}
        }
        input++
    }
}
const result=findHash('00000')
console.log(result.input);
console.log(result.hashValue)
console.log("h")