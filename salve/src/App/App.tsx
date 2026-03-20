import { useEffect, useState } from "react"
import { Container, NotButton } from "./styles"

export interface NotButtonPosition{
    topValue: string,
    leftValue: string
}



export default function App(){
    const [notButtonPosition, setNotButtonPosition] = useState<NotButtonPosition>({
        topValue: "initial",
        leftValue: "initial"
    })

    const handleNotButtonPosition = () => {
        return setNotButtonPosition({
            topValue: (Math.floor(Math.random() * 700 )).toString(),
            leftValue: (Math.floor(Math.random() * 1600 )).toString()
        })
    }

    useEffect(()=>{
        console.log(notButtonPosition)
    }, [notButtonPosition])

    return(
        <>
            <Container>
                <section>
                    <h1>o breno eh gay?</h1>
                    <div>
                        <button>
                            <a href="https://www.youtube.com/shorts/b26wbjul8O8">sim</a>
                        </button>
                        
                        <NotButton 
                            onMouseEnter={handleNotButtonPosition}
                            notButtonPosition={notButtonPosition}
                        >
                            não
                        </NotButton>
                    </div>
                </section>
            </Container>
        </>
    )
}