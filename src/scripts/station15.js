function displayList() {
    let fruitslist = [];
    document.querySelectorAll('#fruits > p').forEach(ele => {
        fruitslist.push(`<li>${ele.innerText}</li>`)
    });
    let content = fruitslist.join('');
    document.querySelector('#fruits').innerHTML = `<ul>${content}</ul>`;
}