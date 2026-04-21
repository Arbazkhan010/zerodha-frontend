import React from 'react';

function Eduction() {
    return (
         <div className='container-fluid mt-5'>
            <div className='row'>
                <div className='col-6'>
                      <img src='media/images/education.svg' style={{width:"70"}}/>
                </div>
                <div className='col-6 mt-3'>
                   <h1 className='mb-3 fs-2'>Free and open market education</h1>
                   <p>Varsity, the largest online stock market education book in the world coverinf everything from the basics to advaced trading.</p>
                   <a href='' style={{textDecoration:"none"}}>Versity</a>

                    <p className='mt-5'>TradingQ&A, the most active trading and investment community in India for all market related queries</p>
                   <a href='' style={{textDecoration:"none"}}>TradingQ&A</a>
                </div>
    
            </div>
            </div>

    );
}

export default Eduction;