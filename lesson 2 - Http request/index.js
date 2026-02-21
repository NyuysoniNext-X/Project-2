function NN_X(check) {
    const request = new XMLHttpRequest()

    request.open("GET", 'http://127.0.0.1:8000/')

    request.addEventListener('readystatechange', () => {
        if(request.readyState === 4 && request.status === 200) {
            //console.log(request.responseText);
            check(undefined, request.responseText);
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