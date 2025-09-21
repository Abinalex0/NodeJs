const fs = require('fs');

fs.readFile('example.txt', 'utf8', (err, data) => {
  if (err) throw err;
  console.log("File content:", data);
});
fs.writeFile('output.txt','hello',(err)=>{
    if(err) throw err;
    console.log('successfull')
})