import styled from 'styled-components';

const Div = styled.div`
    text-align: center;
    background-color: aquamarine;
    color: black;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    min-height: 100vh;
    width: 100%;
`;
function App() {
    return (
        <Div>
            <i className="fa fa-calendar"></i>
            <div>123</div>
        </Div>
    );
}

export default App;
