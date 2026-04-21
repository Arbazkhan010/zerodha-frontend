import React from 'react';
function Footer() {
    return ( 
        <div className='container-fluid border-top mt-5'>
            <div className='row mt-5'>
                <div className='col'>
                    <img src="media/images/logo.svg" style={{width:"50%"}}/>
                    <p>
                        &copy; 2010-2026, Not Zerodha Broking Ltd. All right reserved.
                    </p>
                </div>
                <div className='col-md-3 col-6 mt-2'>
                    <p>Company</p>
                        <a href='#' className="text-muted text-decoration-none ">About</a><br/>
                        <a href='#' className="text-muted text-decoration-none">Products</a><br/>
                        <a href='#' className="text-muted text-decoration-none">Pricing</a><br/>
                        <a href='#' className="text-muted text-decoration-none">Referral programme</a><br/>
                        <a href='#' className="text-muted text-decoration-none">Careers</a><br/>
                </div>
                <div className='col-md-3 col-6'>
                    <p>Support</p>
                    <a href='#'className="text-muted text-decoration-none">Contact</a><br/>
                    <a href='#'className="text-muted text-decoration-none">Support portal</a><br/>
                    <a href='#'className="text-muted text-decoration-none">Z-Connect blog</a><br/>
                    <a href='#'className="text-muted text-decoration-none">List of charges</a><br/>
                    <a href='#'className="text-muted text-decoration-none">Downloads & resources</a><br/>
                </div>
                <div className='col-md-3 col-6'></div>
            </div>
            <div className='mt-5 text-muted' style={{fontSize:"14px"}}>
            <p>Investments in securities market are subject to market risks; read all the related documents carefully before investing.</p>

            <p>Attention investors: 1 Stock brokers can accept securities as margins from clients only by way of pledge in the depository system w.e.f September 01, 2020. 2. Update your e-mail and phone number with your stock broker / depository participant and receive OTP directly from depository on your e-mail and/or mobile number to create pledge. 3. Check your securities / MF / bonds in the consolidated account statement issued by NSDL/CDSL every month.</p>

            <p>India's largest broker based on networth as per NSE. NSE broker factsheet.</p>

            <p>"Prevent unauthorised transactions in your account. Update your mobile numbers/email IDs with your stock brokers. Receive information of your transactions directly from Exchange on your mobile/email at the end of the day. Issued in the interest of investors. KYC is one time exercise while dealing in securities markets - once KYC is done through a SEBI registered intermediary (broker, DP, Mutual Fund etc.), you need not undergo the same process again when you approach another intermediary." Dear Investor, if you are subscribing to an IPO, there is no need to issue a cheque. Please write the Bank account number and sign the IPO application form to authorize your bank to make payment in case of allotment. In case of non allotment the funds will remain in your bank account. As a business we don't give stock tips, and have not authorized anyone to trade on behalf of others. If you find anyone claiming to be part of Zerodha and offering such services, please create a ticket here.</p>
            </div>
        </div>
    );
}

export default Footer;