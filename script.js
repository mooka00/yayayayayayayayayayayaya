const workshops = [
    { id: 1, title: 'Скетчинг', category: 'Творчество', places: 3, description: 'Нарисуем городской пейзаж маркерами.' },
    { id: 2, title: 'Керамика', category: 'Творчество', places: 0, description: 'Сделаем небольшую чашку из глины.' },
    { id: 3, title: 'Робототехника', category: 'Техника', places: 4, description: 'Соберём робота, который объезжает препятствия.' },
    { id: 4, title: '3D-печать', category: 'Техника', places: 0, description: 'Подготовим модель и посмотрим, как её печатает принтер.' },
    { id: 5, title: 'Леттеринг', category: 'Творчество', places: 2, description: 'Сделаем открытку с надписью от руки.' },
]

const categories = document.getElementById('allCategories')
const freePlaces = document.getElementById('freePlaces')
const listWorkshops = document.getElementById('listWorkshops')

function Render() {
    listWorkshops.innerHTML = ''
    workshops.forEach((el) => {
        if (freePlaces.checked) {
            if (el.places > 0) {
                if (categories.value === el.category) {
                    const li = document.createElement('li')
                    li.append(`Название: ${el.title}, категория: ${el.category}, места: ${el.places}`)
                    listWorkshops.append(li)
                } else if (categories.value === '') {
                    const li = document.createElement('li')
                    li.append(`Название: ${el.title}, категория: ${el.category}, места: ${el.places}`)
                    listWorkshops.append(li)
                }
            }
            } else if (categories.value === el.category) {
                const li = document.createElement('li')
                li.append(`Название: ${el.title}, категория: ${el.category}, места: ${el.places}`)
                listWorkshops.append(li)
            } else if (categories.value === '') {
                const li = document.createElement('li')
                li.append(`Название: ${el.title}, категория: ${el.category}, места: ${el.places}`)
                listWorkshops.append(li)
            }

        })
    console.log(freePlaces.checked)
}

categories.addEventListener('change', () => {
    Render()
})

freePlaces.addEventListener('change', () => {
    Render()
})

Render()