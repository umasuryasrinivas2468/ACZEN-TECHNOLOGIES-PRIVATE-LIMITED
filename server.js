const express = require('express');
const axios = require('axios');
const cors = require('cors');
const cheerio = require('cheerio');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());

app.get('/proxy', async (req, res) => {
    const targetUrl = req.query.url;

    if (!targetUrl) {
        return res.status(400).send('URL is required');
    }

    try {
        const response = await axios.get(targetUrl, {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
            },
            responseType: 'text',
            // Prevent axios from throwing on non-2xx status codes
            validateStatus: function (status) {
                return status >= 200 && status < 600;
            },
        });

        const contentType = response.headers['content-type'];
        
        // Only process HTML content for modification
        if (contentType && contentType.includes('text/html')) {
            const $ = cheerio.load(response.data);
            
            // Set a <base> tag to correctly resolve relative resource paths (CSS, JS, images)
            // If a base tag already exists, remove it before adding the new one.
            $('base').remove();
            $('head').prepend(`<base href="${targetUrl}">`);

            res.status(response.status).send($.html());
        } else {
            // For non-HTML content (images, CSS, etc.), we need to stream it directly.
            // This part is complex; the current implementation focuses on the HTML document.
            // For now, we will send back the raw response if it's not HTML.
            res.status(response.status).set('Content-Type', contentType).send(response.data);
        }

    } catch (error) {
        console.error('Error fetching the URL:', error.message);
        res.status(500).send(`Error fetching the URL: ${error.message}`);
    }
});

app.listen(PORT, () => {
    console.log(`Proxy server for Aczen is listening on port ${PORT}`);
});