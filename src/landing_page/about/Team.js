import React from 'react';
function Team() {
    return ( 
          <div className='contianer'>
            <div className='row p-3 mt-5 border-top'>
                <h1 className='text-center'>People</h1>
            </div>
            <div className='row p-3 text-muted' style={{lineHeight:'1.8', fontSize:'1.2em'}}>
                <div className='col-6 p-3 text-center'>
                   <img src="media/images/Arbaz_Photo.png" style={{borderRadius:"100%",width:"50%"}}/>
                   <h4 className='mt-5'>Mohd Arbaz Khan</h4>
                   <h6>Full Stack Developer</h6>
                </div>
                <div className='col-6 p-3'>
                  <p>I am passionate developer with a strong interest in full-stack web development. I have built projects using modern technologies like React, Node.js, and MongoDB.</p>

                  <p>I enjoys solving real-world problems through code and continuously improving my skills in backend systems and scalable applications.</p>
                  <p>Currently, I am focused on building practical projects and preparing for software development roles.</p>
                  <p>In my free time, I enjoy playing sports and exploring new technologies.</p>
                  {/* <p>Connect on <a href="" style={{textDecoration:'none'}}>Homepage</a>/<a href="" style={{textDecoration:'none'}}>TradingQna</a>/<a href="" style={{textDecoration:'none'}}>Twitter</a></p> */}

                </div>
            </div>
        </div>
    );
}

export default Team;