class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
            const sortedWord1 = s.split("").sort().join("");
            const sortedWord2 = t.split("").sort().join("");
            if (sortedWord1 == sortedWord2 ){
                return true;
            }
            else 
            return false;
        
        }
}