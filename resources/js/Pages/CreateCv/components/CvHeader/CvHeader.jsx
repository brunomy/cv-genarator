import { Box } from '@mui/material'
import { useState } from 'react'

export default function CvHeader(name = '', role = '', phone = '', email = '', address = '') {

  if(!name && !role && !phone && !email && !address){
    return '';
  }

  return `
    <section class="cv_header">
      <div class="info1">
        <h1>${name}</h1>
        <p>${role}</p>
      </div>
      <div class="info2">
        <p>${phone}</p>
        <p>${email}</p>
        <p>${address}</p>
        <p></p>
      </div>
    </section>

    <style>
      .cv_header{
        background: #5a568e;
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        border-radius: 0;
        color: #fff;
        padding: 10px 25px;
        border-radius: 7px;
        border: 2px solid #3c386a;
      }

      .cv_header .info1 h1{
        margin: 0 0 3px;
        font-size: 26px;
      }
      .cv_header .info1 p{
        margin: 0;
        font-size: 14px;
      }
      .cv_header .info2{
        display: flex;
        flex-direction: column;
        gap: 5px;
      }
      .cv_header .info2 p{
        margin: 0;
        font-size: 12px;
        text-align: right;
      }
      .cv_header .info3 b{
        
      }
      .cv_header .info3 p{
        margin: 0;
        font-size: 12px;
        line-height: 14px;
        color: #3c386a;
        background: #fff;
        padding: 2px 5px;
        border-radius: 3px;
      }
    </style>
  `;
}