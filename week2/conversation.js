// //Convert the string to byte
// const str ="Hello"
// const arr = new Uint8Array([...str].map(char=>char.charCodeAt(0)))

// console.log(arr)


//Base 64 Conversion
const arr=new Uint8Array([72,101,108,108,111])
const base64=Buffer.from(arr).toString("base64")
console.log(base64)
//Decode it 
const decode64=Buffer.from(base64,'base64').toString('utf-8')

console.log(decode64)