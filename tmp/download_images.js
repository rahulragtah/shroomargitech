const https = require('https');
const fs = require('fs');
const path = require('path');

const images = [
  { url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBbtrOz1C-rFc0ZmhKOvPgsp6-9xCwdYGO-yJmG_hMybsiVdQoGgyJHNQeA7mqTCLJMl_ry3GNR52cHITMv2kvKQ8ng9EOM1v3cbni_u1o561sMOJPi3-gTlmSyPM10JNRnBYfgQDTZ09ydtX-0i_avKpVmdI03w4KcGnLiH9aLBHWvTQfz2dfurI-X-P9u5cRW44UMgMMwIRJ0QiN8_LAb3x21ZJsZMik-Vl6N-v9x_j3YIYKucD0fdQD5uUf037HIzURMiNdYqalW', name: 'process-hero.jpg' },
  { url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuApe9Ci68RffPLt4G5ATd0n6fLa6w2OnoT1iuj9j2zQOcL_6ksmkqxCiNi1ApRv5WHsG49VWrHJ4WIYesXT2zUIEGXy4sastzWMulZkSWgJenrZlHDMABIB6--wvh7F5euGq8mTGO5YtUwPfYaCtTzwvNWRY29NM1hswKHuZSbmCyFifvZrc1GYUiWuM9LETJCciWtDt0bl1J39Z19cau0538EcHXeAV0QLmFrw2KC6znggeGTdzuVFe2Gp4WvN87rF-Fq1jS4x6xFU', name: 'compost.jpg' },
  { url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAuGcsCEPV0wTpFHwkL4Zgi2_RekiIcd5-DzQnR9awGTKl7McGzf4YRenCM1p96DFo9W4A8PVefg_DVvqkwH0dXl-ozwxwpKT-iC51famrro4-m_nHlj067eVq6iFX7P33FnGJpQZud07S1-0Y63gT3xgNbeSEenu54Q_c_T85lQvyhBpg_zk-QyAXi5s2QXS6NzhuxqqQ1W_ugHah2X1YYaivX0aWlLh_Z6BcFArXdU-PYMRS7CNy0mzRkEumXMRJqVZmbyLtiYO-E', name: 'casing.jpg' },
  { url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAdIKMW1tTuuLqsFKKNOcc1zRH0fGjZjSUhQ02dizxncMIW9urYj9LIpMmPxHf8X1BLfjfWbMwQQpt5QvkeMfQED0mAzjeQTLBSSFYfgcd4CuC-PnjhVMat7kNcx26kA08ZUv__tYUewzaeHk_W8CGBWYSLXL68oCqsJRrEkpyRNmew7G-8_uIgZowRmfSnnt0ZjCe3RvvRhIAGG1hbu8SfsvFl2xrgMpxds1WcmtIKY3ySDhqUChVHvnGVSzaXg9AuHJKiIYNQAUKh', name: 'pinning.jpg' },
  { url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCmFcalgyQr5XLE2Nsl16Az_C9fxsZWqmtAsXjvvfzNbPXPMVhcSQT5u64T3G2zdMLRaIVOKwKw5jIOI2r37pGP0SfObH8_op89hkUgjd-ms6n1jL5SRQ_5FxRM6M204zDPPNfBWnXID4TNqzAQlRAFfIETSz4lmEqSOYqaotgLQLT4qpcWPLwlDWo3q9xTIaRYMltbbVfFkEFmhApv7V7F2fcDxf9ZHpLS7Ln1WcS4ELe0I9CcDrwDwDv2X75w9-OjZl6XU1aJqucb', name: 'growth.jpg' },
  { url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAStiQLzTxpZzDAHutajMyE7NpwZi5wMXBm-x3DysLqx7qguKFGAGuEc4u_vhzQsRhfN-lS5-PBkAMmEzUswY47NcDmoGwxi5y09-rqnvGySuS-036gihAOO5lHwe2JwxS5okrILLYkfXbT1OBC5rQuMLwWDSjw_eJZ9xWs6mt-Bp52f88jv0YTUsOcviwUzS8S31xRAFeSqSuw2JoXX7NJ765lzOv4iDlQeFwOuaRXSU4IxCrVkxv6eH0FehHPQm1kNCtl2MUBTB0c', name: 'harvest.jpg' },
  { url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBmB6B9k5UYhRXzzq2vE4IEYSyDsdPs0tVlVdqvkg95wjsxY20aw_QGZdIJGBDavh951FEnXOB6s9X3HPJBRlISx0oC9UWWK9h2V6vWxDeQ7DlJUvTGrp26uAzVmoab0O_buUYQG5hS2sEsvBBdAn9Y_Z1xdQM4tL8QN55BS-k4PgBCf2-tK-fsUsLjMyBFfHh-LwORFXdZMPaN-mF5d2f9fGwFmROX-0XU4kjKxZvWEzVBrIU-gZqcgkGWl22RX9F0_xTDcEz4usFJ', name: 'quality.jpg' },
  { url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAPRmoGp0YVs2ArLgtwKSs0fUO7rmtxZ8w-DZ3AI41JIGWeAHexJKz97p2hatSsJ0Jrdha9hLxxwA7KW3phfITWT0bqAMDcJvEK7sLUpnLuRt3BTc2HP0Yzh-2_fGY5BMZFFNNwrF4j-PE8hUBFQvQbQDppAGHS75MK0VJOnmopkCj2ofUoC4Nf7hcqDhugkuSE54OUMVtx6BTwf-2JgKFy6RbM-GLZuIYhdCchSNBAQKxL0j8ro0hD6tT2bZWXnJx8TVEq0T_w4RvS', name: 'farm-hero.jpg' },
  { url: 'https://picsum.photos/seed/mushroom-farm/800/1000', name: 'about-farm.jpg' },
  { url: 'https://picsum.photos/seed/owner1/300/300', name: 'owner1.jpg' },
  { url: 'https://picsum.photos/seed/owner2/300/300', name: 'owner2.jpg' },
  { url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA1He2zDbiFg0nmewAL001g9cRYiloigSIAbMDXpyrcNBnT9NTCJnDMkMgQuNnfkqebONCVW-0h5-MWU6ieufvvQMLQN8TdFwiBkh4JyTwy8qgS1kwQ_36INpl5UtNafWBgwyqXIxA0wJpWb8uyeUXb1yLnu25kfhKU52W9XOqTaKxsX--BdSn1q3C_hTUGnAA7T80zMYF1VnQ7MGuTiPZKdEyLWv9fc9BLuqxzbuw6OBJqO5zbiSUkOYRcLs2LoQUU6wOgYS6G3OzS', name: 'map.jpg' },
  { url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD4WhjknyLQ-exbNWqin7V0evRoS18buJgcWsbBgP2CBtJRQIS8GDHRhUzCAywVFqcbzgISSOgKLBZ5Gkkd835gCxguGulg4hjCDHn2se_IJCzY6wnLh5zhzCp2p0OZqzeQ4ohYaGlx0gCFhzvyRwJdkxNMCa7-WwQvxq_5tLyaBWNDUKLOX26nIxy3Z6flLOExug_LYJxjMwzYAX3oqZ5FZyEZeYg03pi7IZ8cFYjnDr5_67XH8mEXn5t77IjndnzjXm9s0lLdBpHs', name: 'inspection.jpg' },
  { url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDdRRAyhx6bIyXaig56pLVzPaH2ZKMZib6iW4sZUUa8FlGAijsPmnn9I5gxiZYdm9sMWlzh0zL-7f-zWz-bTG4h_oSTzsWWPDTbOn3NyWs09b_6cCsGlBrL_OpqZlwqj4a5pEbGZQQ33m3MF-AXAutavkNZMcMQBmW479402CeshDCmhTXHtE_ZM8s4v7wdmzlh0SvFWswSm5iZ4-i3JjjlSVl9FGTYBDwUZISWLSSEUx1fB6oPC_In81uQXIMyeOKYjQZn27fgVgT6', name: 'logo.png' },
  { url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCGtBi6a_0H2LdSdtXbUMZFImAkcAbFtAslbcNIf-UIRrGWjJGNF8ZyWSJ5YVerhuZTgl2TzM8vilO2CHVG9Ps3BKzeCCoLsLAAbBMhfuXIVBt7nf_fP-nEAYrKoWNHhcAvdHvn-NR2YGh-eghikAivKxp5A86h8wXmBYdEi--MYQ01t88xdtQrdd86YiuK_fB5RDAI6-dDJzM5UOyijJKitj5OYoM-SMKTXTGQNiRhO-MLX9fqqaqnE8CHkk4qFIRbHCiWj3CYzNL3', name: 'harvest-2.jpg' },
  { url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAKgC9WHNbolIAeqF96dWvOXpDaUMgGQ9NcwyC74_fXDxSTqmR7HZLyAifLpSdThDPvgB_JkHFJ3zjJ2UiX4PWOvEu9nHmz8VnKEjtQ2SkSnzY0Yy7f8_jyzcN4CuWvFidoiTf6AkZUxygWYLDAIHNsbe_RMHBELhPowFYOgE8SZpBHw6xGUDvytKXAHd54G5Edf0V1Wzh0MDLPllPnBA8R1BXsOpEn-EYgW0RHcBt1iYNoeqlzcjxQVVkvOcgP1AJkV-rn7_fkkoVZ', name: 'dashboard.jpg' },
  { url: 'https://picsum.photos/seed/training/1200/800', name: 'training.jpg' }
];

const dir = path.join(process.cwd(), 'public', 'images');
if (!fs.existsSync(dir)) {
  fs.mkdirSync(dir, { recursive: true });
}

images.forEach(img => {
  const file = fs.createWriteStream(path.join(dir, img.name));
  https.get(img.url, response => {
    if (response.statusCode === 302 || response.statusCode === 301) {
      https.get(response.headers.location, res => {
        res.pipe(file);
      });
    } else {
      response.pipe(file);
    }
    file.on('finish', () => {
      file.close();
      console.log(`Downloaded ${img.name}`);
    });
  }).on('error', err => {
    fs.unlink(path.join(dir, img.name), () => {});
    console.error(`Error downloading ${img.name}: ${err.message}`);
  });
});
