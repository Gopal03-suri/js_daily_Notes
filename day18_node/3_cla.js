let argsArr = process.argv.slice(2);
console.log(argsArr)

// convert arr to object

let argobje = {};
for(ele of argsArr){
   let keyValueArr =  ele.split('=');
   let [key,value] = keyValueArr;
   argsObj[key] = val;
}
console.log(argsObj)