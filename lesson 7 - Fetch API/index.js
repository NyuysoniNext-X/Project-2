fetch('tsconfig.json').then(data => {
    console.log('promise 1 accepted: ', data);
    return data.json()
}).then(data => {
    console.log(data);
}).catch(err => {
    console.log(err)
});