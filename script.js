const neutral_900 = "hsl(227, 75%, 14%)";
const neutral_800 = "hsl(226, 25%, 17%)";
const neutral_700 = "hsl(225, 23%, 24%)";
const neutral_600 = "hsl(226, 11%, 37%)";
const neutral_300 = "hsl(0, 0%, 78%)";
const neutral_200 = "hsl(217, 61%, 90%)";
const neutral_100 = "hsl(0, 0%, 93%)";
const neutral_0 = "hsl(200, 60%, 99%)";
const red_400 = "hsl(3, 86%, 64%)";
const red_500 = "hsl(3, 71%, 56%)";
const red_700 = "hsl(3, 77%, 44%)";
const light_gradient = "linear-gradient(180deg, #EBF2FC 0%, #EEF8F9 100%)";
const dark_gradient = "linear-gradient(180deg, #040918 0%, #091540 100%)";

// смена темы
const themeSwitchButton = document.getElementById("theme-switch-button");
const header = document.querySelector("header");
const headContainer = document.querySelector('#head-container');
const filterButtons = headContainer.querySelectorAll(".filter-button");
const componentContainers = document.querySelectorAll('.component-container');
const extensionTitles = document.querySelectorAll('.component-container h2');
const extensionDescriptions = document.querySelectorAll('.component-container p');
const removeButtons = document.querySelectorAll('.remove-button');
const sliderInputs = document.querySelectorAll('.switch-button input[type="checkbox"]');
const switchLogo = themeSwitchButton.children[0];
let isLightTheme = false;
let activeFilterButton = null;
themeSwitchButton.addEventListener("click", () => {
    switchLogo.classList.add("fade-out");
    setTimeout(() => {
        if (isLightTheme) {
            document.body.style.backgroundImage = dark_gradient;
            header.style.backgroundColor = neutral_800;
            switchLogo.src = "assets/images/icon-sun.svg";
            header.children[0].src = "assets/images/logo-2.svg";
            header.children[0].alt = "logo dark";
            header.children[1].style.backgroundColor = neutral_700;
            headContainer.children[0].style.color = neutral_0;
            filterButtons.forEach((btn) => {
                btn.style.backgroundColor = neutral_700;
                btn.style.color = neutral_300;
                btn.style.borderColor = neutral_600;
            });
            if (activeFilterButton) {
                activeFilterButton.style.backgroundColor = red_400;
                activeFilterButton.style.color = neutral_900;
                activeFilterButton.style.borderColor = red_400;
            }
            componentContainers.forEach((card) => {
                card.style.backgroundColor = neutral_800;
                card.style.borderColor = neutral_600;
            });
            extensionTitles.forEach((title) => {
                title.style.color = neutral_0;
            });
            extensionDescriptions.forEach((desc) => {
                desc.style.color = neutral_300;
            });
            removeButtons.forEach((btn) => {
                btn.style.backgroundColor = neutral_800;
                btn.style.color = neutral_100;
                btn.style.borderColor = neutral_600;
            });
            sliderInputs.forEach((input) => {
                const slider = input.nextElementSibling;
                if (input.checked) {
                    slider.style.backgroundColor = red_400;
                } else {
                    slider.style.backgroundColor = neutral_600;
                }
            });
            isLightTheme = false;
        } else {
            document.body.style.backgroundImage = light_gradient;
            header.style.backgroundColor = neutral_0;
            switchLogo.src = "assets/images/icon-moon.svg";
            header.children[0].src = "assets/images/logo-1.svg";
            header.children[0].alt = "logo light";
            header.children[1].style.backgroundColor = neutral_100;
            headContainer.children[0].style.color = neutral_900;
            filterButtons.forEach((btn) => {
                btn.style.backgroundColor = neutral_0;
                btn.style.color = neutral_900;
                btn.style.borderColor = neutral_300;
            });
            if (activeFilterButton) {
                activeFilterButton.style.backgroundColor = red_700;
                activeFilterButton.style.color = neutral_0;
                activeFilterButton.style.borderColor = red_700;
            }
            componentContainers.forEach((card) => {
                card.style.backgroundColor = neutral_0;
                card.style.borderColor = neutral_200;
            });
            extensionTitles.forEach((title) => {
                title.style.color = neutral_900;
            });
            extensionDescriptions.forEach((desc) => {
                desc.style.color = neutral_600;
            });
            removeButtons.forEach((btn) => {
                btn.style.backgroundColor = neutral_0;
                btn.style.color = neutral_900;
                btn.style.borderColor = neutral_300;
            });
            sliderInputs.forEach((input) => {
                const slider = input.nextElementSibling;
                if (input.checked) {
                    slider.style.backgroundColor = red_700;
                } else {
                    slider.style.backgroundColor = neutral_300;
                }
            });
            isLightTheme = true;
        }
        
        switchLogo.classList.remove("fade-out");
    }, 150);
});

// фильтрация
filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        filterButtons.forEach((btn) => {
            btn.style.backgroundColor = isLightTheme ? neutral_0 : neutral_700;
            btn.style.color = isLightTheme ? neutral_900 : neutral_300;
            btn.style.borderColor = isLightTheme ? neutral_300 : neutral_600;
        });
        btn.style.backgroundColor = isLightTheme ? red_700 : red_400;
        btn.style.color = isLightTheme ? neutral_0 : neutral_900;
        btn.style.borderColor = isLightTheme ? red_700 : red_400;
        activeFilterButton = btn;
    });
});
const filterAllButton = filterButtons[0];
const filterActiveButton = filterButtons[1];
const filterInactiveButton = filterButtons[2];
filterAllButton.addEventListener("click", () => {
    sliderInputs.forEach((input) => {
        input.parentElement.parentElement.parentElement.style.display = "";
    });
});
filterActiveButton.addEventListener("click", () => {
    sliderInputs.forEach((input) => {
        if (input.checked) {
            input.parentElement.parentElement.parentElement.style.display = "";
        } else {
            input.parentElement.parentElement.parentElement.style.display = "none";
        }
    });
});
filterInactiveButton.addEventListener("click", () => {
    sliderInputs.forEach((input) => {
        if (input.checked) {
            input.parentElement.parentElement.parentElement.style.display = "none";
        } else {
            input.parentElement.parentElement.parentElement.style.display = "";
        }
    });
});

// удаление
removeButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        btn.parentElement.parentElement.remove();
    });
});

// инициализация цветов слайдеров
sliderInputs.forEach((input) => {
    const slider = input.nextElementSibling;
    if (input.checked) {
        slider.style.backgroundColor = isLightTheme ? red_700 : red_400;
    } else {
        slider.style.backgroundColor = isLightTheme ? neutral_300 : neutral_600;
    }
});

// переключение
sliderInputs.forEach((input) => {
    input.addEventListener("change", () => {
        const slider = input.nextElementSibling;
        if (input.checked) {
            slider.style.backgroundColor = isLightTheme ? red_700 : red_400;
        } else {
            slider.style.backgroundColor = isLightTheme ? neutral_300 : neutral_600;
        }
    });
});