import { client } from "@gradio/client";

async function run() {
    const response_0 = await fetch("https://raw.githubusercontent.com/gradio-app/gradio/main/test/test_files/bus.png");
    const exampleImage = await response_0.blob();
    
    // Test importing IDM-VTON
    const app = await client("yisol/IDM-VTON");
    const result = await app.predict("/tryon", [        
        {"background": exampleImage, "layers":[],"composite":null}, 
        exampleImage,     // clothing image
        "Hello!!", 
        true, 
        true, 
        30, 
        42, 
    ]);

    console.log(JSON.stringify(result.data, null, 2));
}

run().catch(console.error);
