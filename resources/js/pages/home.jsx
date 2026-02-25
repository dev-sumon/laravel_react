import Layout from "../layouts/layout";

function Home(){
    return(
        <>
            <h2 className="text-9xl text-pink-500">Home page</h2>
        </>
    );
}

Home.layout = page => <Layout>{page}</Layout>

export default Home;