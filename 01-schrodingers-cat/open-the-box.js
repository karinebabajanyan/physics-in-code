async function openTheBox() {
    const url = process.env.CAT_FACTS_URL;

    const response = await fetch(url);
    const data = await response.json();

    console.log(data.fact);
}

openTheBox();