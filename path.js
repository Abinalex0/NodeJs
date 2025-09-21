const path = require('path');

console.log(path.basename('/users/abin/docs/file.txt'));
console.log(path.dirname('/users/abin/docs/file.txt'));  
console.log(path.extname('file.txt'));                   
console.log(path.join(__dirname, 'files', 'myfile.txt'));
