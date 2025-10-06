import AdvancedSearch from "./AdvancedSearch";
import SimpleSearch from "./SimpleSearch";

export default function SearchBox(){

    return(
        <div>
            <SimpleSearch/>
            <AdvancedSearch/>
        </div>
    )
}