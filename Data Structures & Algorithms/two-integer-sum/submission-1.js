class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        const n = nums.length;
        for ( let i = 0; i< n;i++){
            let m = target - nums[i];
            for ( let j = i+1 ; j <n ; j++){
                if (nums[j]==m){
                    return [i,j]; 
                }
            }
        
        
        }
    }
}
