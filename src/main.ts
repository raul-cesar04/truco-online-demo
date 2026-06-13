import Deck from "./Truco/Deck";

function main(): void {
    const d = new Deck(true);
    for(let i = 0; i < 3; i++){
        console.log(d.draw()?.toString());
    }
    console.log("SHOBBA");

    d.display_cards();
}

main();