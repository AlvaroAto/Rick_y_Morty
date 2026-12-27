import styled from "styled-components";

const FormDiv = styled.div`
    min-height: 100vh;
    display: flex;
    justify-content: center;
    flex-direction: column;
    align-items: center;
    width: 100%;
    padding: 24px 16px;
    box-sizing: border-box;

    h1 {
        text-align: center;
        font-family: GetSchwifty-Regular;
    }

    .contact-card {
        max-width: 560px;
        width: 100%;
        background-color: rgba(0, 104, 107, 0.92);
        border: 3px solid #A6F1FE;
        border-radius: 12px;
        padding: 28px 24px;
        color: #efefef;
        text-align: center;
        box-sizing: border-box;

        p {
            font-family: PatrickHand-Regular, sans-serif;
            font-size: 1.15rem;
            line-height: 1.55;
            margin: 0 0 16px;
        }
    }

    .contact-actions {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: 12px;
        margin-top: 20px;
    }

    .contact-btn {
        display: inline-block;
        font-family: PatrickHandSC-Regular, sans-serif;
        font-weight: bold;
        font-size: 1.05rem;
        letter-spacing: 1px;
        background-color: #A6F1FE;
        color: #00474a;
        padding: 8px 22px;
        border-radius: 8px;
        border: 2px solid #A6F1FE;
        cursor: pointer;
        transition: all 0.25s ease;

        &:hover {
            background-color: #00474a;
            color: #A6F1FE;
        }

        &.secondary {
            background-color: transparent;
            color: #efefef;

            &:hover {
                background-color: #A6F1FE;
                color: #00474a;
            }
        }
    }
`;

export default FormDiv;
