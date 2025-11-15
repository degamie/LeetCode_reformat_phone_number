var reformatNumber = function (number) {
  //New Approach#1
  //T(C(N)==O(1)   and S(C(N)==O(N) as it reuires const space alloc iteratively
    var recursiveReformatNumber = function(number) {// recursive function to add dashes, needs a string without dashes as input
        if (number.length <= 3){//printing Number's 3rd Lenght Requirement
            return number;
        }
        if (number.length == 4){//printing Number's  4th Length Requirement
            return number.substring(0,2) + "-" + number.substring(2,4);//Printing Number's Substring 
        }
        else {//Printing Number's Recursive Substring
            return number.substring(0,3) + "-" + recursiveReformatNumber(number.substring(3, number.length));
        }
    };
    return recursiveReformatNumber(number.replace(/\D/g, ""));//Printing Output
}
//Old Approach
// var reformatNumber = function(number) {
//     let nums=number;
//     let out=new List();let n=number.length;
//     for(let i=0;i<n;i++){
//         for(let j=i+1;i<n-1;j++){
//         if(nums[j]>nums[i] && nums[i].includes('-') || nums.includes(' ') && nums[j+2] <nums[j+(n-1)+1]){
//             out=concat(nums[j].remove('-'),nums[j+(n-1).remove(' ')]);
//         }}  
//     return out;
// )};
