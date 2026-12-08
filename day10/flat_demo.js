let arr1 = [10,20,[30,40,[50,60]]];

// Wap to flatten this array,without using inbuilt flat() method
function flatten(arr){
    let result = [];
    for(let item of arr){
        if(Array.isArray(item)){
            result = result.concat(flatten(item));
        }else{
            result.push(item);
        }
    }
    return result;
}
console.log(flatten(arr1));
// In JavaScript, 
// flat() is an array method used to convert a nested array into a single-level array by removing nested levels.