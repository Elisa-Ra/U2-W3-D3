booksUrl = "https://striveschool-api.herokuapp.com/books"

const getData = function () {
  // Utilizzo il metodo FETCH per richiedere i dati alla API
  fetch(booksUrl)
    .then((res) => {
      // Se otteniamo la response
      console.log("RESPONSE", res)

      return res.json() // <-- Attendo
    })
    .then((data) => {
      const row = document.getElementById("row")

      data.forEach((book) => {
        // Colonna
        const col = document.createElement("div")
        col.className = "col-12 col-sm-6 col-md-4 col-lg-4" // Uso le classi di bootstrap

        // Card
        const card = document.createElement("div")
        card.className = "card h-100"
        card.style.width = "18rem"

        // Immagine
        const img = document.createElement("img")
        img.className = "card-img-top"
        img.src = book.img
        img.alt = "book-cover"

        // Body della card
        const cardBody = document.createElement("div")
        cardBody.className = "card-body d-flex flex-column"

        // Titolo
        const title = document.createElement("h5")
        title.className = "card-title"
        title.innerText = book.title

        // Prezzo
        const price = document.createElement("p")
        price.className = "card-text"
        price.innerText = book.price + "€"

        // Div dei pulsanti
        const buttonGroup = document.createElement("div")
        buttonGroup.className = "d-flex gap-3 mt-3 w-100"

        // Pulsante scarta
        const button_remove = document.createElement("button")
        button_remove.className = "btn btn-danger flex-fill"
        button_remove.innerText = "Scarta"
        button_remove.addEventListener("click", () => {
          col.remove()
        })

        // Pulsante compra ora
        const button_shop = document.createElement("button")
        button_shop.className = "btn btn-success flex-fill"
        button_shop.innerText = "Compra"
        button_shop.addEventListener("click", () => {
          const ul_cart = document.getElementById("shopping")
          const li_cart = document.createElement("li")
          li_cart.className = "list-group-item d-flex justify-content-between"
          const bookTitle = document.createElement("span")
          bookTitle.innerText = book.title

          const removeBtn = document.createElement("button")
          removeBtn.className = "btn btn-sm btn-outline-danger "
          const trashIcon = document.createElement("i")
          trashIcon.className = "fas fa-trash-alt"

          removeBtn.appendChild(trashIcon)

          removeBtn.addEventListener("click", () => {
            li_cart.remove()
          })

          li_cart.appendChild(bookTitle)
          li_cart.appendChild(removeBtn)
          ul_cart.appendChild(li_cart)
        })

        // AppendChild per comporre la card
        cardBody.appendChild(title)
        cardBody.appendChild(price)
        buttonGroup.appendChild(button_remove)
        buttonGroup.appendChild(button_shop)
        cardBody.appendChild(buttonGroup)
        card.appendChild(img)
        card.appendChild(cardBody)
        col.appendChild(card)
        row.appendChild(col)
      })
    })
    .catch((err) => {
      console.log("Errore nella request", err)
    })
}

getData()
