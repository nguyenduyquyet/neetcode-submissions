class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        const m = nums.length;
        for (let i = 0; i<m;i++){
            for (let j= i+1; j<m ; j++){
                if (nums[i] == nums[j] ){
                    return true
                }
            }
        }
        return false
    }
}