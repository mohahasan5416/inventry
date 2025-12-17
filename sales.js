  
const sampleData = [
    
    {date: "12/7/2024", item: "jimbo", qty: 120, price: "13$", amount: "245$"},
    {date: "22/12/2024", item: "mojo", qty: 567, price: "12$", amount: "345$"},
    {date: "13/6/2025", item: "buscuits", qty: 345, price: "20$", amount: "345$"},
    {date: "19/9/2022", item: "resta", qty: 167, price: "20$", amount: "345$", total:"223$"}
];

let counter = 1;

function createTableCard() {
    let wrapper = document.createElement("div"); 
    wrapper.className = "wrapper";

    let title = `Table ${months++}`;

    let card = document.createElement("div");
    card.className = "card";

    let closeBtn = document.createElement("button");
    closeBtn.className = "close-btn";
    closeBtn.textContent = "X";

    // When closing → replace table with placeholder
    closeBtn.onclick = () => {
        card.style.display = "none";

        let placeholder = document.createElement("div");
        placeholder.className = "placeholder";
        placeholder.textContent = title;

        // Click placeholder → restore table
        placeholder.onclick = () => {
            placeholder.remove();
            card.style.display = "block";
        };

        wrapper.insertBefore(placeholder, card);
    };

    let table = document.createElement("table");
    table.innerHTML = `
        <thead>
            <tr>
                <th>prodect details</th>
                <th>price</th>
                <th>unitprice</th>
                <th>category</th>
                <th>amount</th>
            </tr>
        </thead>
    `;

    let tbody = document.createElement("tbody");

    sampleData.forEach(row => {
        let tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${row.date}</td>
            <td>${row.item}</td>
            <td>${row.qty}</td>
            <td>${row.price}</td>
            <td>${row.amount}</td>
        `;
        tbody.appendChild(tr);
    });

    table.appendChild(tbody);

    card.appendChild(closeBtn);
    card.appendChild(table);
    wrapper.appendChild(card);

    return wrapper;
}

document.getElementById("btnNew").onclick = () => {
    document.getElementById("months").appendChild(createTableCard());
};

// Load first table automatically
document.getElementById("months").appendChild(createTableCard());
