        class MemoryGame {
            constructor() {
                this.cards = [];
                this.flippedCards = [];
                this.matchedPairs = 0;
                this.moves = 0;
                this.gameStarted = false;
                this.gameStartTime = null;
                this.timerInterval = null;
                this.symbols = ['🎮', '🎲', '🎯', '🎪', '🎨', '🎭', '🎸', '🎺'];
                this.initGame();
            }

            initGame() {
                this.createCards();
                this.renderBoard();
                this.resetStats();
            }

            createCards() {
                this.cards = [];
                const cardPairs = [...this.symbols, ...this.symbols];
                
                // Shuffle the cards
                for (let i = cardPairs.length - 1; i > 0; i--) {
                    const j = Math.floor(Math.random() * (i + 1));
                    [cardPairs[i], cardPairs[j]] = [cardPairs[j], cardPairs[i]];
                }

                this.cards = cardPairs.map((symbol, index) => ({
                    id: index,
                    symbol: symbol,
                    isFlipped: false,
                    isMatched: false
                }));
            }

            renderBoard() {
                const board = document.getElementById('gameBoard');
                board.innerHTML = '';

                this.cards.forEach(card => {
                    const cardElement = document.createElement('div');
                    cardElement.className = 'card';
                    cardElement.dataset.cardId = card.id;
                    
                    cardElement.innerHTML = `
                        <div class="card-face card-back">?</div>
                        <div class="card-face card-front">${card.symbol}</div>
                    `;
                    
                    cardElement.addEventListener('click', () => this.flipCard(card.id));
                    board.appendChild(cardElement);
                });
            }

            flipCard(cardId) {
                const card = this.cards[cardId];
                const cardElement = document.querySelector(`[data-card-id="${cardId}"]`);

                // Prevent flipping if already flipped, matched, or two cards are already flipped
                if (card.isFlipped || card.isMatched || this.flippedCards.length >= 2) {
                    return;
                }

                // Start timer on first move
                if (!this.gameStarted) {
                    this.startTimer();
                    this.gameStarted = true;
                }

                // Flip the card
                card.isFlipped = true;
                cardElement.classList.add('flipped');
                this.flippedCards.push(cardId);

                // Check for match when two cards are flipped
                if (this.flippedCards.length === 2) {
                    this.moves++;
                    this.updateMoves();
                    setTimeout(() => this.checkMatch(), 1000);
                }
            }

            checkMatch() {
                const [firstCardId, secondCardId] = this.flippedCards;
                const firstCard = this.cards[firstCardId];
                const secondCard = this.cards[secondCardId];

                if (firstCard.symbol === secondCard.symbol) {
                    // Match found
                    firstCard.isMatched = true;
                    secondCard.isMatched = true;
                    
                    const firstElement = document.querySelector(`[data-card-id="${firstCardId}"]`);
                    const secondElement = document.querySelector(`[data-card-id="${secondCardId}"]`);
                    
                    // Keep cards flipped and add matched styling
                    firstElement.classList.add('matched');
                    secondElement.classList.add('matched');
                    
                    this.matchedPairs++;
                    this.updatePairs();
                    
                    // Check for game completion
                    if (this.matchedPairs === this.symbols.length) {
                        setTimeout(() => this.gameComplete(), 500);
                    }
                } else {
                    // No match - flip cards back
                    firstCard.isFlipped = false;
                    secondCard.isFlipped = false;
                    
                    const firstElement = document.querySelector(`[data-card-id="${firstCardId}"]`);
                    const secondElement = document.querySelector(`[data-card-id="${secondCardId}"]`);
                    
                    firstElement.classList.remove('flipped');
                    secondElement.classList.remove('flipped');
                }

                this.flippedCards = [];
            }

            startTimer() {
                this.gameStartTime = Date.now();
                this.timerInterval = setInterval(() => {
                    const elapsed = Date.now() - this.gameStartTime;
                    const minutes = Math.floor(elapsed / 60000);
                    const seconds = Math.floor((elapsed % 60000) / 1000);
                    document.getElementById('timer').textContent = 
                        `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
                }, 1000);
            }

            updateMoves() {
                document.getElementById('moves').textContent = this.moves;
            }

            updatePairs() {
                document.getElementById('pairs').textContent = `${this.matchedPairs}/${this.symbols.length}`;
            }

            resetStats() {
                this.moves = 0;
                this.matchedPairs = 0;
                this.gameStarted = false;
                this.flippedCards = [];
                
                if (this.timerInterval) {
                    clearInterval(this.timerInterval);
                }
                
                document.getElementById('timer').textContent = '00:00';
                document.getElementById('moves').textContent = '0';
                document.getElementById('pairs').textContent = `0/${this.symbols.length}`;
            }

            gameComplete() {
                clearInterval(this.timerInterval);
                const finalTime = document.getElementById('timer').textContent;
                
                document.getElementById('finalTime').textContent = finalTime;
                document.getElementById('finalMoves').textContent = this.moves;
                document.getElementById('winModal').style.display = 'block';
            }

            restart() {
                this.resetStats();
                this.initGame();
            }

            newGame() {
                this.symbols = this.shuffleSymbols(['🎮', '🎲', '🎯', '🎪', '🎨', '🎭', '🎸', '🎺', '🎵', '🎤', '🎬', '🎊', '🎈', '🎀', '🎁', '⭐']);
                this.restart();
            }

            shuffleSymbols(array) {
                const shuffled = [...array];
                for (let i = shuffled.length - 1; i > 0; i--) {
                    const j = Math.floor(Math.random() * (i + 1));
                    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
                }
                return shuffled.slice(0, 8);
            }
        }

        // Initialize game
        let game = new MemoryGame();

        // Global functions for buttons
        function startNewGame() {
            game.newGame();
        }

        function restartGame() {
            game.restart();
        }

        function closeModal() {
            document.getElementById('winModal').style.display = 'none';
            game.newGame();
        }
