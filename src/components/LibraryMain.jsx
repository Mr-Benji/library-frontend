import { useState } from 'react'
import LibraryButton from './LibraryButton'
import LibraryHeader from './LibraryHeader'

function LibraryMain() {
    const [count, setCount] = useState(0);

    function incrementNumber() {
        setCount(count + 1);
    }

    return (
        <main>
            <LibraryHeader />
            <h2>WELCOMING PAGE</h2>
            <LibraryButton buttonName="Increment" buttonAction={incrementNumber} />
            <div>Increment value is {count} </div>
        </main>
    );
}

export default LibraryMain
