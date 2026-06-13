enum CardSuit {
    DIAMONDS, // OURO
    SPADES, // ESPADAS
    HEARTS,// COPAS
    CLUBS // PAUS
}


export class Card{
    private static readonly DISPLAY_NUMBERS: string[] = [
       "4",
       "5",
       "6",
       "7",
       "Q",
       "J",
       "K",
       "A",
       "2",
       "3"
    ];

    private static readonly DISPLAY_SUIT: string[] = [
        "Picafumo",
        "Espadilha",
        "Copas",
        "Zap"
    ]

    public get suit(): CardSuit {
        return this._suit;
    }

    public get number(): number {
        return this._number;
    }

    public get displayNumber(): string {
        return Card.DISPLAY_NUMBERS[this._number] ?? "X";
    }

    public get displaySuit(): string {
        return Card.DISPLAY_SUIT[this._suit] ?? "Y";
    }

    constructor(private _number: number, private _suit: CardSuit){}

    public toString(): string{
        return `${this.displayNumber} de ${this.displaySuit}`;
    }
}


export default class Deck{
    private _deck: Card[];
    
    constructor(private _baralhoCurto: boolean = false){
        this._deck = [];
        this.generate_deck();
    }
    
    private generate_deck(): void {
        this._deck = [];
        let start = this._baralhoCurto ? 4 : 0;

        for(const v of [CardSuit.CLUBS, CardSuit.DIAMONDS, CardSuit.HEARTS, CardSuit.SPADES]){
            for(let i = start; i < 10; i++){
                this._deck.push(new Card(i, v));
            }
        }

    }

    public reshuffle() : void {
        this.generate_deck();
    }

    public draw(): Card | undefined{
        if(this._deck.length < 1) return undefined;

        const index = Math.floor(Math.random() * this._deck.length);
        return this._deck.splice(index, 1)[0];
    }



    public display_cards(): void {
        for(let c of this._deck){
            console.log(c.toString());
        }
    }
}