function selectionSort(arr){
    
   for(let i=0;i<arr.length;i++){
      let max = -Infinity;
      let index = 0;

      for(let j=0;j<arr.length-i;j++){
         if(arr[j] > max){
            max = arr[j];
            index = j;
         }
      }
      [arr[index] , arr[arr.length-1-i]] = [arr[arr.length-i-1] , arr[index]];
   }
   return arr;
}

console.log(selectionSort([3, 1, 4, 2]));
console.log(selectionSort([10, -1, 2]));
console.log(selectionSort([5, 4, 3, 2, 1]));


// ---------------------- in increasing order -------------------

// function selectionSort(arr){
    
//     for(let i=arr.length-1;i>=0;i--){
//        let max =i;

//        for(let j=i-1;j>=0;j--){
//          if(arr[j] > arr[max]){
//             max = j;
//          }
//        }
//        [arr[i] , arr[max]] = [arr[max] , arr[i]];
//     }
//     return arr;
// }

// console.log(selectionSort([3, 1, 4, 2]));



// --------------------------in decreasing order-----------------------

// function selectionSort(arr){
    
//     for(let i=0;i<arr.length;i++){
//        let max =i;

//        for(let j=i+1;j<arr.length;j++){
//          if(arr[j] > arr[max]){
//             max = j;
//          }
//        }
//        [arr[max] , arr[i]] = [arr[i] , arr[max]];
//     }
//     return arr;
// }

// console.log(selectionSort([3, 1, 4, 2]));


// ------------------------- using minimum value --------------------------


// function selectionSort(arr){
    
//     for(let i=0;i<arr.length;i++){
//        let min =i;

//        for(let j=i+1;j<arr.length;j++){
//          if(arr[j] < arr[min]){
//             min = j;
//          }
//        }
//        [arr[i] , arr[min]] = [arr[min] , arr[i]];
//     }
//     return arr;
// }

// console.log(selectionSort([3, 1, 4, 2]));