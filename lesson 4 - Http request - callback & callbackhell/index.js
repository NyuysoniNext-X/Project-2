function NN_X(resource, check) {
    const request = new XMLHttpRequest()

    request.open("GET", resource);

    request.addEventListener('readystatechange', () => {
        if(request.readyState === 4 && request.status === 200) {
            //console.log(request.responseText);
            const result = JSON.parse(request.responseText);
            check(undefined, result);
        } else {
            //console.log('Could not fetch data');
            check("Couldn't Fetch data", undefined);
        }
    })

  request.send()
}

NN_X('tsconfig.json',(err, data) => {
    console.log(data);
})
NN_X('tsconfig1.json',(err, data) => {
    console.log(data)
})
NN_X('tsconfig2.json',(err, data) => {
    console.log(data)
})