function NN_X(check) {
    const request = new XMLHttpRequest()

    request.open("GET", 'tsconfig.json');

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

NN_X((err, data) => {
    if(err) {
        console.log(err);
    } else if(data){
        console.log(data)
    }
})