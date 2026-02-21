function NN_X(resource) {
    const request = new XMLHttpRequest()
    return new Promise((resolve, reject) => {
        request.open("GET", resource);

        request.addEventListener("readystatechange", () => {
            if (request.readyState === 4 && request.status === 200) {
                const data = JSON.parse(request.responseText);
                resolve(data);
            } else if (request.readyState === 4) {
                reject('err');
            }
        })
        request.send();
    })
}

NN_X('tsconfig.json').then(data => {
    console.log('promise 1 accepted: ', data);
    return NN_X('tsconfig1.json');
}).then(data => {
    console.log('promise 2 accepted: ', data);
    return NN_X('tsconfig2.json');
}).then(data => {
    console.log('promise 3 accepted: ', data);
}).catch(err => {
    console.log('rejected: ', err);
})
