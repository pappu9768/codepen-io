import Editor from './Editor'
import Output from './output'

const Code = () => {
    return (
        <>
            <div style={{
                display: "flex",
                gap: "16px",
                padding: "16px",
                background: "#121212", // full page background
                height: "100vh",
                boxSizing: "border-box",
            }}>
                <Editor />
                <Output />
            </div>


        </>
    )
}

export default Code
