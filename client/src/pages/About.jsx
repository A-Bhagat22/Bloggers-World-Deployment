import { Button } from "flowbite-react";
import { useState } from "react";
export default function About() {

        const [var1, setVar1] = useState(0);
        return(
            <div>
                <h1>{var1}</h1>
                <Button onClick={() => setVar1(var1 +1)}>Click it</Button>
            </div>
        )
    }