console.log(1);
console.log(2);

setTimeout(() => {
    console.log('callback function fired');
}, 2000);

console.log(3);
console.log(4);

const getTodos = (callback) => {
const request = new XMLHttpRequest();

request.addEventListener('readystatechange', () => {
    //console.log(request, request.readyState);
    if(request.readyState === 4 && request.status === 200){
        const data = JSON.parse(request.responseText);
        callback(undefined, data);
        console.log(request, request.responseText);
    } else if(request.readyState === 4){
        callback('could not fetch data', undefined)
        console.log('could not fetch the data', undefined)
    }
});

request.open('GET', 'https://jsonplaceholder.typicode.com/todos/');
request.send()
};

getTodos((err, data) => {
    console.log('callback fired');
    if(err){
        console.log(err);
    }else {
        console.log(data);
    }
});

getTodos('todos/luigi.json', (err, data) => {
    console.log(data);
    getTodos('todos/mario.json', (err, data) => {
        console.log(data);
        getTodos('todos/shaun.json', (err, data) => {
            console.log(data);
        });
    });
});

console.log(3);
console.log(4);

request.addEventListener('readystatechange', () => {
    if(request.readyState === 4 && request.status === 200){
        
    }
})



