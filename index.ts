let nums:number[] = [-13, -4, 3, 10, 14, 20, 35, 42, 68, 98];

function binarySearch(arr:number[], target:number):number {
    let left = 0;
    let right = arr.length - 1;

    while (left <= right) {
        const mid = Math.floor((left + right) / 2);
        if (arr[mid] === target) {
            return mid;
        } else if (arr[mid] < target) {
            left = mid + 1; 
        } else {
            right = mid - 1; 
        }
    }

    return -1; 
}

console.log(binarySearch(nums, 35));