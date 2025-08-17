import Image from "next/image"
import { SimplePokemon } from '../interfaces/simple-pokemon';
import { PokemonCard } from "./PokemonCard";


interface Props {
    pokemons: SimplePokemon[];
}

export const PokemonGrid = ({ pokemons }: Props) => {
    return (
        <>
            {
                pokemons.map((pokemon) => (
                    <div key={pokemon.id} className="flex flex-col items-center">
                        <PokemonCard pokemon={pokemon}/>
                    </div>
                ))
            }
        </>
    )
}
