
interface ChaicardProp{
  name:string;
  price:number;
  special?: boolean
}

export function Chaicard(
    { name, price, special=false } : ChaicardProp
){
        return (
            <article>
                <h2>
                    {name} {special && <span>fuck</span>}
                </h2>
                <p>{price}</p>
            </article>
        );
    }