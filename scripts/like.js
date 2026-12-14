(() => {
    const storageKey = "closing-tag-liked-cards";
    const cards = Array.from(document.querySelectorAll(".card"));

    const readLikedCards = () => {
        try {
            const saved = JSON.parse(localStorage.getItem(storageKey) || "[]");
            return new Set(
                Array.isArray(saved)
                    ? saved.filter((value) => Number.isInteger(value) && value >= 0 && value < cards.length)
                    : [],
            );
        } catch {
            return new Set();
        }
    };

    const likedCards = readLikedCards();

    const saveLikedCards = () => {
        try {
            localStorage.setItem(storageKey, JSON.stringify(Array.from(likedCards)));
        } catch {
            // Лайки остаются рабочими и без localStorage, например в приватном режиме.
        }
    };

    cards.forEach((card, index) => {
        const iconButton = card.querySelector(".card__icon-button");
        const likeButton = card.querySelector(".card__like-button");
        const heart = card.querySelector(".like-icon");
        const buttonText = likeButton?.querySelector(".button__text");

        if (!iconButton || !likeButton || !heart || !buttonText) {
            return;
        }

        const updateState = (isLiked, animate = false) => {
            heart.classList.toggle("is-liked", isLiked);
            heart.classList.remove("is-animating");

            if (isLiked && animate) {
                // Перезапускаем короткую анимацию только при новом клике, не при загрузке страницы.
                void heart.getBoundingClientRect();
                heart.classList.add("is-animating");
            }

            iconButton.setAttribute("aria-pressed", String(isLiked));
            likeButton.setAttribute("aria-pressed", String(isLiked));
            iconButton.setAttribute("aria-label", isLiked ? "Убрать лайк" : "Поставить лайк");
            buttonText.textContent = isLiked ? "Unlike" : "Like";
        };

        updateState(likedCards.has(index));

        const toggleLike = () => {
            const isLiked = !likedCards.has(index);

            if (isLiked) {
                likedCards.add(index);
            } else {
                likedCards.delete(index);
            }

            updateState(isLiked, isLiked);
            saveLikedCards();
        };

        heart.addEventListener("animationend", (event) => {
    if (event.animationName === "sparks-burst") {
        heart.classList.remove("is-animating");
    }
});

        iconButton.addEventListener("click", toggleLike);
        likeButton.addEventListener("click", toggleLike);
    });

    const saveButton = document.querySelector(".save-button");
    const memoryDialog = document.querySelector(".memory-dialog");
    const closeDialogButton = memoryDialog?.querySelector(".memory-dialog__close");
    const saveDialogButton = memoryDialog?.querySelector(".memory-dialog__save");

    saveButton?.addEventListener("click", () => {
        if (typeof memoryDialog?.showModal === "function") {
            memoryDialog.showModal();
        }
    });

    closeDialogButton?.addEventListener("click", () => {
        memoryDialog.close();
    });

    saveDialogButton?.addEventListener("click", () => {
        memoryDialog.close();
        window.print();
    });

    memoryDialog?.addEventListener("click", (event) => {
        if (event.target === memoryDialog) {
            memoryDialog.close();
        }
    });
})();
