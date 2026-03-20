import { styled } from "styled-components"
import { NotButtonPosition } from "./App"

interface NotButtonProps{
    notButtonPosition: NotButtonPosition
}

export const Container = styled.div`
    height: 100vh;
    background-color: #150A08;

    display: flex;
    justify-content: center;
    align-items: center;

    section{
        display: flex;
        align-items: center;
        flex-direction: column;

        min-width: 600px;

        h1{
            font-size: 2.6rem;
            width: 70%;
            text-align: center;

            color: white;

            font-style: italic;
        }

        div{
            width: 80%;

            padding: 2rem;
            margin-top: 1.5rem;

            button{
                padding: 1rem 2rem;
                background-color: green;

                color: white;
                font-size: 2.5rem;

                border-radius: 1rem;
                outline: 0;

                border: 3px white solid;

                margin: 0 2.25rem;

                &:hover{
                    border: 3px solid gray;

                    & > a{
                        color: gray
                    }
                }

                a{
                    color: white;
                    text-decoration: none;
                }
            }

        }

    

    }
`

export const NotButton = styled.button`
    position: ${({ notButtonPosition }: NotButtonProps)=>{
        const { topValue, leftValue } = notButtonPosition

        if(topValue === "initial" && leftValue === "initial"){
            return "relative"
        }else{
            return "absolute"
        }
    }};

    top: ${({ notButtonPosition }: NotButtonProps)=>{
        const { topValue } = notButtonPosition

        return `${topValue}px`
    }};

    left: ${({ notButtonPosition }: NotButtonProps)=>{
        const { leftValue } = notButtonPosition

        return `${leftValue}px`
    }}


`