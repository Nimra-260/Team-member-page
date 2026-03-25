

## ✨ Features

* ✅ Fully Responsive (Mobile, Tablet, Desktop)
* 👥 Team Member Cards
* 🔍 Filter by Role (Developers, Designers, Managers)
* 🎨 Clean UI with Hover Effects
* 🌐 Social Media Icons
* ⚡ Fast and Lightweight

---

## 🛠️ Technologies Used

* HTML5
* CSS3 (Grid & Flexbox)
* JavaScript (DOM Manipulation)
* Google Fonts (Poppins)
* Font Awesome Icons

---

## 📁 Project Structure

```
hk-team-page/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

---

## ⚙️ How It Works

Each team member card uses a `data-role` attribute:

```html
<div class="card" data-role="dev">
```

JavaScript filters cards dynamically:

```javascript
function filterTeam(role) {
    const cards = document.querySelectorAll('.card');

    cards.forEach(card => {
        if (role === 'all' || card.dataset.role === role) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}
```

---

## 📱 Responsive Design

The layout is built using **CSS Grid**:

```css
.team-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 20px;
}
```

---

## ▶️ How to Run Locally

1. Download or clone the repository
2. Open `index.html` in your browser

---


## ✨ Customization

* Add new team members in `index.html`
* Change roles using `data-role`
* Update styles in `style.css`
* Modify filtering logic in `script.js`

---

## 📌 Future Improvements

* 🔄 Add slider/carousel
* 🌙 Dark mode
* 🔍 Search functionality
* 🎬 Animations


