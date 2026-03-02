


  const loadData = () =>{
    fetch('https://jsonplaceholder.typicode.com/todos/1')
  .then(respons => respons.json())
  .then(json => console.log(json));
  }

  const loadPost = () => {
    const url = 'https://jsonplaceholder.typicode.com/posts'
    fetch(url)
    .then(res => res.json())
    .then(data => displayData(data))
  }

  const displayData = (posts) => {
    posts.forEach(element => {
    const newEl = document.createElement('div');
    newEl.classList.add('border', 'border-red-400', 'bg-gray-200', 'rounded-lg', 'p-6', 'flex', 'flex-col', 'gap-2');
    newEl.innerHTML = `<div>
      <h1 class="text-3xl font-bold">${element.title}</h1>
      <p class="text-gray-600 font-medium text-2xl">user ID: <span>${element.id}</span></p>
      <p class="font-light text-2xl ">${element.body}</p>
    </div>`;

    document.getElementById('dispalyData').appendChild(newEl);

    


    
    
    });
  }