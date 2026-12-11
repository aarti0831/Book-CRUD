const bookForm = document.getElementById('bookForm');

const bookContainer = document.getElementById('bookContainer');

const bookNameControl = document.getElementById('bookNameControl');

const authorNameControl = document.getElementById('authorNameControl');

const bookPriceControl = document.getElementById('bookPriceControl');

const update = document.getElementById('updateBookBtn');

const addBookBtn = document.getElementById('addBookBtn');


let bookArr = [
    {
        bookId: 1,
        bookName: "Rich Dad Poor Dad",
        authorName: "Robert Kiyosaki",
        bookPrice: 350
    },
    {
        bookId: 2,
        bookName: "Wings of Fire",
        authorName: "APJ Abdul Kalam",
        bookPrice: 250
    },
    {
        bookId: 3,
        bookName: "The Alchemist",
        authorName: "Paulo Coelho",
        bookPrice: 300
    }
];


// Read

function createList(arr) {

    let result = '';

    arr.forEach((ele) => {

        result += `
        <li class="list-group-item d-flex justify-content-between align-items-center mb-2">

            <div>
                <strong>${ele.bookName}</strong>
                <p class="mb-0">${ele.authorName}</p>
                <small>₹${ele.bookPrice}</small>
            </div>

            <div>
                <button onclick="onEdit(this)"
                data-id="${ele.bookId}"
                class="btn btn-outline-info">
                Edit
                </button>

                <button onclick="onRemove(this)"
                data-id="${ele.bookId}"
                class="btn btn-outline-danger">
                Remove
                </button>
            </div>

        </li>`;
    });

    bookContainer.innerHTML = result;
}

createList(bookArr);


// Add

function onBookAdd(eve) {

    eve.preventDefault();

    let bookObj = {
        bookId: Date.now(),
        bookName: bookNameControl.value,
        authorName: authorNameControl.value,
        bookPrice: bookPriceControl.value
    };

    bookArr.push(bookObj);

    createList(bookArr);

    bookForm.reset();

    console.log(bookArr);
}

bookForm.addEventListener('submit', onBookAdd);


// Edit

function onEdit(ele) {

    let EDIT_ID = ele.getAttribute('data-id');

    let EDIT_OBJ = bookArr.find(book => {
        return book.bookId == EDIT_ID;
    });

    bookNameControl.value = EDIT_OBJ.bookName;

    authorNameControl.value = EDIT_OBJ.authorName;

    bookPriceControl.value = EDIT_OBJ.bookPrice;

    bookForm.setAttribute('edit-id', EDIT_ID);

    addBookBtn.classList.add('d-none');

    update.classList.remove('d-none');
}


// Update

function onBookUpdate() {

    let UPDATE_ID = bookForm.getAttribute('edit-id');

    let updatedBook = {
        bookName: bookNameControl.value,
        authorName: authorNameControl.value,
        bookPrice: bookPriceControl.value,
        bookId: UPDATE_ID
    };

    let getIndex = bookArr.findIndex(book => {
        return book.bookId == updatedBook.bookId;
    });

    bookArr[getIndex] = updatedBook;

    createList(bookArr);

    bookForm.reset();

    addBookBtn.classList.remove('d-none');

    update.classList.add('d-none');

    bookForm.removeAttribute('edit-id');
}

update.addEventListener('click', onBookUpdate);


// Remove

function onRemove(ele) {

    let getConfirm = confirm('Are you sure?');

    if (getConfirm) {

        let REMOVE_ID = ele.dataset.id;

        let removeIndex = bookArr.findIndex(book => {
            return book.bookId == REMOVE_ID;
        });

        bookArr.splice(removeIndex, 1);

        createList(bookArr);
    }
}
