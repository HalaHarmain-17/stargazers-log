fetch('./events.json')
.then((Response) => {
    if (!Response.ok) {
        throw new Error('HTTP error! status: ${response.status}');
    }
    return Response.json();

})
.then((events) => {
    console.log("Data loaded successfully:", events);
    const list = document.querySelector('#starred');
    list.innerHTML = '';
    events.forEach((event) => {
        const item = document.createElement('li');
        item.textContent = '${event.name} - starred ${event.starred}';
        list.appendChild(item);

    });
})
.catch((error) => console.error("Failed to laod events:", error));

