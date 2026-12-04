# BE HALLOWEEN: Test start, end game API

1. Chạy lệnh `node generate-keypairs.js`

2. Ở Terminal, copy hết phần text
```shell
{"encryptionPublicKey":"MIIBIjANBg...","verificationPublicKey":"MIIBIjANBg..."}
```

3. Mở Swagger, call api start với request body là phần text vừa copy ở bước 2
=> API endpoint sẽ trả về response theo format như dưới:
```json
{
  "success": true,
  "statusCode": 201,
  "data": {
    "success": true,
    "message": "Bắt đầu trò chơi thành công.",
    "data": "{\"encryptedKey\":\"c7OzRIMQDdWL1II2c0v7pSqkTCHw5BNRGCS0P4+uUWSWagU3+dCyyXWQ8FH6wrVqvs/3V2r+7m0NIKP7ugk4Sij/MQbqEZoi2ndNcyRzK1nF9WyG5la7ov28v2kptjHsn5xryunoWPENpy0E6a+PoqnkztYeVEV+U1myC/JHuvDbLGPsr5o0sW4c+mjGJz5F4EaKPIdc0dWqESKU+J2ls/BuAzqdsDx0cYmj1T7jlRzlpi2g3GUZDxIM0y45IJLCdPrM+wJVrBRahNuMJIE9XeI39EoFhpn+TOGTfEaVBzhBqFTdkOkw1HKTN/FVikjtwlejN20X1ttbe2u8PZfQKg==\",\"iv\":\"bbb3Ajhv+fbJKVoM\",\"encryptedData\":\"y4tO525fzIUZQqjXlGkD+53gZzU42u6ie8kNiXiTwdhvbBhUp20JM3CMFcV3fPaaTNWoEBkBWOr6/vzt4AMl3MLtl+PHHAhHh4m28NjrR71glcIrvyzw6p9PtMG/voN5igwSxbi606lkdzMGY5vlUSdtqLSZOvz5uc7u+VJpUMv2h4dc3WLgofditnf1AL9mSDpR4I96zk2KVcGf5uXY9H2FmmISMxkL1gryL1DWK6n+uuBAGyTxtHFxAzkXqG0++ZWW+quobeocMhypGygkSHN6rF8t2sdyyhxgacmq+LlxBcgS/5IWvoCSGjYfpHoJYP133+BdYqzmGgHtWRz8xXYHZPBPBH+cgJjREm7dnEtCLve1WA/5b/hGhP5lTemuE26vLAHH+iceFLaMMKTp9q9T7PeDzI3urJYRAo2ETpnqtE4eaqvStF7u42W9OPwdbvSzDp3c9OGdndsF/cyXTYZpbazQQvRftTd1ecyOOqmnYtLF+vhlyDcG3BuRBT+CZ9wjpkV21MZolCkvJBaMCV8NCDCSmldmUYuAjYQqbHsui+D6aKg61ZdGv0MOBHWRvchf1Gh0rLTCWhEHWsUnVGjqsZH/2Emeq2BF2VP67/OL8sC7X0jEAoQ4qSRQ8LnA2JnzEwx2XzpgsJB1jFZLJu3TJdlunKa2QaN4kpUHxYDx8ClWVCANgXnJdBcHOak/sjpTsJiGENGWqNyRpolc5kTcbtACsLHB4+r9hzoItDi68jA1tY/0I0b5CojyQcYx9cgXyNwSYAyj7N/VzR6A+SW7XLQ1H9N0CQ8Nu4iAQJUnbHVzOP2Gn5GPO+EjKAm3rA0dA2g4+/AEWpq3g5wfqZ97WHgCWnQsfcIug4es9aDhpS0y9aT6/Z0QeX17G/g3EQ0lQZB76Y1IhcaNXiVshp/eU0R3Kq5ecxvEQq5P4S/YigzbmYfz4TqJ9tlUw2BCUzwV2C3+Hmdr3FhUAAChpwF5nPFpt2543f2R52fkAGAShPJaty0oU/rzebuaBkqRH/Z59+mhBBjdlkDDQCIvFpokxxg7nQCs8icWYKUuSGil0tsBxfNidS+VRh0TatqOhpmrpXH6CC77B6gIhu+ROVji9HNq+XykFIdyyXgLJTzISuPyn7Gnh0LqAsLCNNwguMEnjRPHTiY9KCBEgfdz9G9r9KGw6XcaUHsbFQryEo8AR/HMjfOejznN05BFRfGJk1yFFTECJ6SgCdXIdeDrVIeRsDnJbwdTmR5jsou2uL7VlTICrvwpdqJ5fMLrv9Pw7YgVQmZ/hArUN07pqTKSRZpGN5g9kWCTSaZrxxaJcK03rrSa5IaTUbruJrvkmdw34Ux9tHd0MHpuNrWIEsigR6EHYuubrpmxncWbZEUDeIE6ekJy4wNqvWGnIBqbq+4GYi11YipTXxi4BkhUc2ZQVE606Q2UEAEiHg+8RHwDoJUK+jBBzfWyMQCLer+7Xe62+0bXYKk7KmbQwzNNCUbsEe1nmmviArbWk2pqDgxEn9aOtRSXuqSJAH8KPBWptIQErmOslVuzU7jS1Mzw10POoEqFjf82ZxPhFoDq4WIuXBSXGbLZ1uAmG5UdqmD03jm9RzAafgpheUmQDixZEH/FGBzoWTdu5YyPZGfMRyCwA3AVZROaIvKJRVmQUrQD8gqsH97y7IuA8ijdtgG8L1ra1TCMgTs6W1Uvxw6m5qLmYfcT+EXvwMAyDHKYgmWeWgjoQswSOMb0GVnb05hCfrZPPtfrbpjVuSXugRjZgoJ5EkkMihBmXRgtx78hjplYUmyi8FmjsvOpThPjYwclxozqW92O4M0=\"}"
  },
  "timestamp": "2026-10-14T11:00:13.952Z"
}
```

4. Copy hết value của field `data.data` (nhớ chừa ra 2 dấu nháy kép " ở đầu và cuối)
```
{\"encryptedKey\":\"c7OzRIMQDdWL1II2c0v7pSqkTCHw5BNRGCS0P4+uUWSWagU3+dCyyXWQ8FH6wrVqvs/3V2r+7m0NIKP7ugk4Sij/MQbqEZoi2ndNcyRzK1nF9WyG5la7ov28v2kptjHsn5xryunoWPENpy0E6a+PoqnkztYeVEV+U1myC/JHuvDbLGPsr5o0sW4c+mjGJz5F4EaKPIdc0dWqESKU+J2ls/BuAzqdsDx0cYmj1T7jlRzlpi2g3GUZDxIM0y45IJLCdPrM+wJVrBRahNuMJIE9XeI39EoFhpn+TOGTfEaVBzhBqFTdkOkw1HKTN/FVikjtwlejN20X1ttbe2u8PZfQKg==\",\"iv\":\"bbb3Ajhv+fbJKVoM\",\"encryptedData\":\"y4tO525fzIUZQqjXlGkD+53gZzU42u6ie8kNiXiTwdhvbBhUp20JM3CMFcV3fPaaTNWoEBkBWOr6/vzt4AMl3MLtl+PHHAhHh4m28NjrR71glcIrvyzw6p9PtMG/voN5igwSxbi606lkdzMGY5vlUSdtqLSZOvz5uc7u+VJpUMv2h4dc3WLgofditnf1AL9mSDpR4I96zk2KVcGf5uXY9H2FmmISMxkL1gryL1DWK6n+uuBAGyTxtHFxAzkXqG0++ZWW+quobeocMhypGygkSHN6rF8t2sdyyhxgacmq+LlxBcgS/5IWvoCSGjYfpHoJYP133+BdYqzmGgHtWRz8xXYHZPBPBH+cgJjREm7dnEtCLve1WA/5b/hGhP5lTemuE26vLAHH+iceFLaMMKTp9q9T7PeDzI3urJYRAo2ETpnqtE4eaqvStF7u42W9OPwdbvSzDp3c9OGdndsF/cyXTYZpbazQQvRftTd1ecyOOqmnYtLF+vhlyDcG3BuRBT+CZ9wjpkV21MZolCkvJBaMCV8NCDCSmldmUYuAjYQqbHsui+D6aKg61ZdGv0MOBHWRvchf1Gh0rLTCWhEHWsUnVGjqsZH/2Emeq2BF2VP67/OL8sC7X0jEAoQ4qSRQ8LnA2JnzEwx2XzpgsJB1jFZLJu3TJdlunKa2QaN4kpUHxYDx8ClWVCANgXnJdBcHOak/sjpTsJiGENGWqNyRpolc5kTcbtACsLHB4+r9hzoItDi68jA1tY/0I0b5CojyQcYx9cgXyNwSYAyj7N/VzR6A+SW7XLQ1H9N0CQ8Nu4iAQJUnbHVzOP2Gn5GPO+EjKAm3rA0dA2g4+/AEWpq3g5wfqZ97WHgCWnQsfcIug4es9aDhpS0y9aT6/Z0QeX17G/g3EQ0lQZB76Y1IhcaNXiVshp/eU0R3Kq5ecxvEQq5P4S/YigzbmYfz4TqJ9tlUw2BCUzwV2C3+Hmdr3FhUAAChpwF5nPFpt2543f2R52fkAGAShPJaty0oU/rzebuaBkqRH/Z59+mhBBjdlkDDQCIvFpokxxg7nQCs8icWYKUuSGil0tsBxfNidS+VRh0TatqOhpmrpXH6CC77B6gIhu+ROVji9HNq+XykFIdyyXgLJTzISuPyn7Gnh0LqAsLCNNwguMEnjRPHTiY9KCBEgfdz9G9r9KGw6XcaUHsbFQryEo8AR/HMjfOejznN05BFRfGJk1yFFTECJ6SgCdXIdeDrVIeRsDnJbwdTmR5jsou2uL7VlTICrvwpdqJ5fMLrv9Pw7YgVQmZ/hArUN07pqTKSRZpGN5g9kWCTSaZrxxaJcK03rrSa5IaTUbruJrvkmdw34Ux9tHd0MHpuNrWIEsigR6EHYuubrpmxncWbZEUDeIE6ekJy4wNqvWGnIBqbq+4GYi11YipTXxi4BkhUc2ZQVE606Q2UEAEiHg+8RHwDoJUK+jBBzfWyMQCLer+7Xe62+0bXYKk7KmbQwzNNCUbsEe1nmmviArbWk2pqDgxEn9aOtRSXuqSJAH8KPBWptIQErmOslVuzU7jS1Mzw10POoEqFjf82ZxPhFoDq4WIuXBSXGbLZ1uAmG5UdqmD03jm9RzAafgpheUmQDixZEH/FGBzoWTdu5YyPZGfMRyCwA3AVZROaIvKJRVmQUrQD8gqsH97y7IuA8ijdtgG8L1ra1TCMgTs6W1Uvxw6m5qLmYfcT+EXvwMAyDHKYgmWeWgjoQswSOMb0GVnb05hCfrZPPtfrbpjVuSXugRjZgoJ5EkkMihBmXRgtx78hjplYUmyi8FmjsvOpThPjYwclxozqW92O4M0=\"}
```

5. Thay thế nội dung của file `encrypted_payload.txt` bằng value vừa copy ở bước 4

6. Chạy lệnh `node decrypt-payload.js`

7. Mở file `decrypted.json`, sửa `false` thành `true` ở những item mình muốn đánh trúng

8. Chạy lệnh `node sign.js`

9. Copy hết nội dung trong file `signed_result.json`
Ví dụ:
```json
{"payload":{"gameId":5,"selectedPositions":[{"id":1,"score":0,"symbolType":"SNOW_GLOBE","isSelected":false},{"id":2,"score":0,"symbolType":"SNOW_GLOBE","isSelected":false},{"id":3,"score":0,"symbolType":"CHRISTMAS_TREE","isSelected":false},{"id":4,"score":0,"symbolType":"CHRISTMAS_TREE","isSelected":false},{"id":5,"score":0,"symbolType":"FIREPLACE","isSelected":false},{"id":6,"score":0,"symbolType":"FIREPLACE","isSelected":false},{"id":7,"score":0,"symbolType":"CHRISTMAS_TREE","isSelected":false},{"id":8,"score":0,"symbolType":"FIREPLACE","isSelected":false},{"id":9,"score":0,"symbolType":"SNOW_GLOBE","isSelected":false},{"id":10,"score":0,"symbolType":"SNOWMAN","isSelected":false},{"id":11,"score":0,"symbolType":"FIREPLACE","isSelected":false},{"id":12,"score":0,"symbolType":"FIREPLACE","isSelected":false},{"id":13,"score":0,"symbolType":"SNOW_GLOBE","isSelected":false},{"id":14,"score":0,"symbolType":"CHRISTMAS_TREE","isSelected":false},{"id":15,"score":0,"symbolType":"CHRISTMAS_TREE","isSelected":false},{"id":16,"score":0,"symbolType":"SNOWMAN","isSelected":false},{"id":17,"score":0,"symbolType":"SNOW_GLOBE","isSelected":false},{"id":18,"score":0,"symbolType":"SNOWMAN","isSelected":false},{"id":19,"score":11.5,"symbolType":"ORNAMENT","isSelected":false},{"id":20,"score":2.2,"symbolType":"ORNAMENT","isSelected":false},{"id":21,"score":2.3,"symbolType":"CANDY_CANE","isSelected":true},{"id":22,"score":1,"symbolType":"BELL","isSelected":false},{"id":23,"score":0.1,"symbolType":"ORNAMENT","isSelected":false},{"id":24,"score":0.2,"symbolType":"BELL","isSelected":false},{"id":25,"score":0.1,"symbolType":"CANDY_CANE","isSelected":false},{"id":26,"score":0.1,"symbolType":"CANDY_CANE","isSelected":false},{"id":27,"score":0.1,"symbolType":"GIFT_BOX","isSelected":false},{"id":28,"score":0.1,"symbolType":"ORNAMENT","isSelected":false},{"id":29,"score":0.1,"symbolType":"ORNAMENT","isSelected":false},{"id":30,"score":0.2,"symbolType":"GIFT_BOX","isSelected":false}]},"signature":"lCoouSeP7yaR5E4MDMHbI84xHhfOhSWfctGUij3jpoeAP/YaJl5GTn3l0EHf8ANrmRd5jBdVxYAEITM/Lcby3NMyqYz2ky0eeW9VTKkve8UyBLSOBAs8ixaOywyyWRl1Yv0F+s0KWxcJClVqhfDLXmFINYbmxolUzPHEsHesLhE4/wxiFMQepPR4qZgQzPo/2Dn06fRuflCWcC743e+ltRL6VxjWdHw0HMdzHOoOCynaFxz5EUwi2iUL4g7lwaawoiKmH2B1Bld113tttXeobV2EqJ/TAhZOKqzl5R7q9e7+63s+l0EMr3ZpkEpFQhnFnB04SvDfTgrq1e31LUYHZQ=="}
```

10. Mở Swagger, call api end với request body là nội dung vừa copy ở bước 9.
=> API endpoint sẽ trả về response theo format như dưới:
```json
{
  "success": true,
  "statusCode": 201,
  "data": {
    "success": true,
    "message": "Kết thúc trò chơi thành công.",
    "data": {
      "finalScore": 2.3,
      "result": "WIN"
    }
  },
  "timestamp": "2026-12-04T04:56:52.840Z"
}
```
