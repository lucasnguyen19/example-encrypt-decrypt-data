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
    "data": "{\"encryptedKey\":\"ZsXzX5khcI4AZ8ISP4WfH4AKbP55EieyrxSoQmdz57zXTgFZt70yEQpCA12zqgecZjPGEO4EA8btxR7I0uNYo9TOeJ58lKxRXg7bf1KcRn6TH7Bmt0OpyO9S28F3RHuoOYvCAUcXLzpA+XpD28SFp900SRKNerDeZQ/RMu69qQcqy4ryPondv0cuizLeRVDLpsQkFQtM466QfzpkZyrpBWFhrRtW2qq+OMj3TIdCl5yrw0Al9eZjcS2EhUwuZURIRFrmePvvUinPUevQtNOP2r/5D/LxJKjHAbumMIr28kG1rbJDL4uksy5le3OriQ35GYtsX7XRQBh1mKaRUCEeSw==\",\"iv\":\"oYHe9AAbxkp53XnP\",\"encryptedData\":\"OEvi5Cz3lJ0Eb0T6C0cqFYDpti8lyefceEF3w6zHrxrqofJCfnCDVF+sWbZmAssHqGNgVxtpgFRk8ieSyP29waqtoF6v/83Ti35cOFKzOSYTJ477OGqiuiZOcjZRXyWm7tcsGo6pLgtZsPxXnpQfftfub5sDKMmbsbitmnVBWNmBsfESlc+Op9NjfmeIzYjOwanRFKmBA+yTJF0Ws8CD01JJwm80yeWsC4zS9F2TkiH2cRmbhr5GNs1z/PlB7eq53kaDA/F2K2G+XpBQ/oapi3YkwNjidfr5Tk/dy2FNcZeJaL1xBQwbW969K+W9Nf2fnZnBxJn9mSN0849cYW/kN9He4sXMwLH/XIAp7SZbVFByQTvCgD4zE1pJCk1itEKIqFoYxXEYWhF0MLIdLhDOpaaRNCNv/yVdFwF+0oy3Eo8qhr2sTR74GdffJBoihq6cYWCL5fbzZ4xSECoEliGkSfKf7KDFTyE5zZHfOtro8y4wOd1PKpz85QPxw8qZHCmsRTdUDUkUXXrUbxQ4skGe0NaQRMGMHDnXoL3XwwufvX5O6j4XMPk8Mb3e2dIs0BZZwVMcLOVppiBPrBZzeUXi8HsIfSt5dD6bDNEz0J3CoFebs+rOeev3P8ClcQnPgkqzjFNoOkQRp6BtZTytTEUl++/Vap48ECJXaqczuIfMRV1K90ZK1z1e8WVaht8nimqe2KViOKWJPbp3JOAnKGFA6qtbvoApP2ps6CJGmA4mlkITqKhFY81dXuhq+eEIpHx5rgjzuQFsg8giJPCWg6NR+5Z3dRIcJxn9vbGzaZCui8pCM4DeYlPNBkiBEucFZU2HQl9TBkmFf9r08iaw5xe9EijRHp8gsoa3fuEty4byJz1446xEsdy0dEerLUWgP+a46xTbGCa7Or+8MKoVT9PuhnlPzHK2JScikjtrdRE/m5y+9Cx1LqjiZ2NdKnqadLUFVQS1/E2T5O7dKFpoGEwMb5Obd9netKT3LqVAS1KkqPoA7DL1JLLqGtxTc06BffmKz5VaOpjvHYOTZfpH3odZi80uP0FaYzI0oc9YEB69lej2uhNj56T0H6Ejv1vR8JdTvUSF3XBDkw1m24ROrtj1oaUBLbLQsT0sTl0fUR6pYH95UZSuc7jpf5+2m8hS8p+lrM/1C47zo1kX5+z+9RaK0bJS7hXNHjNO0wAwhQz8Gr1oSbA5C3sXvk/lnutkUwGMdnmqMoQ3dlVqznD/ifHcdYXBRwU4888t5vuwAfq2ykYCEtvjiXyq0lZodNTPfwJIkwMGwysJssYUJiehTXKJN4IeWNaA56pKX+dSwTyrWCnGateBThx8cLCwzpQEB08DmNIVN/Csda+j9Q6xTmrT2ooMu5ndMlOr6ZgDTkgcB10kSAp+rcxM9XyPyQOwwkGikU7Q7k693PyT4oBReorxhoWoKm2jan6HiCh3aLl72axDTqove9b04XzHd7b65f/MdE57OEcVw33V30jnbxgt/BytdSqj5GZIiuj65pl2eIw0jVRwbFrdTV4ebeMwp4jnnLIL6DnhycFLLDkLUtWElcTuI1G5OLoL4QxuJVUarVSRTKxau1zsaeAEh6vtLoXqRaRI5h5gQm77W5Av2+FUOOU4nfGMtgiqv+aYbG7HH4FBh7eq9y4hXUJh+FlQS1SnAbN/bOWPRIZsF5Hxa4xF8oiTR8jEFq1JGUESfxNJayR4q7BJsBoE2Alz3eIuUUVLgmtfiE0Rb/UkgLpoQKQJzyGwZef4UHQs55apEz0w5gV6ugbhjzDWgTpi8RFbqlHH5U9L0zXN7r6bLWjua9ruzRvFFId2fF8cxs0fefd8vnyvU2sX1odL9Dj8nQppbv3lDS8C79EI\"}"
  },
  "timestamp": "2026-10-14T11:00:13.952Z"
}
```

4. Copy hết value của field `data.data` (nhớ chừa ra 2 dấu nháy kép " ở đầu và cuối)
```
{\"encryptedKey\":\"ZsXzX5khcI4AZ8ISP4WfH4AKbP55EieyrxSoQmdz57zXTgFZt70yEQpCA12zqgecZjPGEO4EA8btxR7I0uNYo9TOeJ58lKxRXg7bf1KcRn6TH7Bmt0OpyO9S28F3RHuoOYvCAUcXLzpA+XpD28SFp900SRKNerDeZQ/RMu69qQcqy4ryPondv0cuizLeRVDLpsQkFQtM466QfzpkZyrpBWFhrRtW2qq+OMj3TIdCl5yrw0Al9eZjcS2EhUwuZURIRFrmePvvUinPUevQtNOP2r/5D/LxJKjHAbumMIr28kG1rbJDL4uksy5le3OriQ35GYtsX7XRQBh1mKaRUCEeSw==\",\"iv\":\"oYHe9AAbxkp53XnP\",\"encryptedData\":\"OEvi5Cz3lJ0Eb0T6C0cqFYDpti8lyefceEF3w6zHrxrqofJCfnCDVF+sWbZmAssHqGNgVxtpgFRk8ieSyP29waqtoF6v/83Ti35cOFKzOSYTJ477OGqiuiZOcjZRXyWm7tcsGo6pLgtZsPxXnpQfftfub5sDKMmbsbitmnVBWNmBsfESlc+Op9NjfmeIzYjOwanRFKmBA+yTJF0Ws8CD01JJwm80yeWsC4zS9F2TkiH2cRmbhr5GNs1z/PlB7eq53kaDA/F2K2G+XpBQ/oapi3YkwNjidfr5Tk/dy2FNcZeJaL1xBQwbW969K+W9Nf2fnZnBxJn9mSN0849cYW/kN9He4sXMwLH/XIAp7SZbVFByQTvCgD4zE1pJCk1itEKIqFoYxXEYWhF0MLIdLhDOpaaRNCNv/yVdFwF+0oy3Eo8qhr2sTR74GdffJBoihq6cYWCL5fbzZ4xSECoEliGkSfKf7KDFTyE5zZHfOtro8y4wOd1PKpz85QPxw8qZHCmsRTdUDUkUXXrUbxQ4skGe0NaQRMGMHDnXoL3XwwufvX5O6j4XMPk8Mb3e2dIs0BZZwVMcLOVppiBPrBZzeUXi8HsIfSt5dD6bDNEz0J3CoFebs+rOeev3P8ClcQnPgkqzjFNoOkQRp6BtZTytTEUl++/Vap48ECJXaqczuIfMRV1K90ZK1z1e8WVaht8nimqe2KViOKWJPbp3JOAnKGFA6qtbvoApP2ps6CJGmA4mlkITqKhFY81dXuhq+eEIpHx5rgjzuQFsg8giJPCWg6NR+5Z3dRIcJxn9vbGzaZCui8pCM4DeYlPNBkiBEucFZU2HQl9TBkmFf9r08iaw5xe9EijRHp8gsoa3fuEty4byJz1446xEsdy0dEerLUWgP+a46xTbGCa7Or+8MKoVT9PuhnlPzHK2JScikjtrdRE/m5y+9Cx1LqjiZ2NdKnqadLUFVQS1/E2T5O7dKFpoGEwMb5Obd9netKT3LqVAS1KkqPoA7DL1JLLqGtxTc06BffmKz5VaOpjvHYOTZfpH3odZi80uP0FaYzI0oc9YEB69lej2uhNj56T0H6Ejv1vR8JdTvUSF3XBDkw1m24ROrtj1oaUBLbLQsT0sTl0fUR6pYH95UZSuc7jpf5+2m8hS8p+lrM/1C47zo1kX5+z+9RaK0bJS7hXNHjNO0wAwhQz8Gr1oSbA5C3sXvk/lnutkUwGMdnmqMoQ3dlVqznD/ifHcdYXBRwU4888t5vuwAfq2ykYCEtvjiXyq0lZodNTPfwJIkwMGwysJssYUJiehTXKJN4IeWNaA56pKX+dSwTyrWCnGateBThx8cLCwzpQEB08DmNIVN/Csda+j9Q6xTmrT2ooMu5ndMlOr6ZgDTkgcB10kSAp+rcxM9XyPyQOwwkGikU7Q7k693PyT4oBReorxhoWoKm2jan6HiCh3aLl72axDTqove9b04XzHd7b65f/MdE57OEcVw33V30jnbxgt/BytdSqj5GZIiuj65pl2eIw0jVRwbFrdTV4ebeMwp4jnnLIL6DnhycFLLDkLUtWElcTuI1G5OLoL4QxuJVUarVSRTKxau1zsaeAEh6vtLoXqRaRI5h5gQm77W5Av2+FUOOU4nfGMtgiqv+aYbG7HH4FBh7eq9y4hXUJh+FlQS1SnAbN/bOWPRIZsF5Hxa4xF8oiTR8jEFq1JGUESfxNJayR4q7BJsBoE2Alz3eIuUUVLgmtfiE0Rb/UkgLpoQKQJzyGwZef4UHQs55apEz0w5gV6ugbhjzDWgTpi8RFbqlHH5U9L0zXN7r6bLWjua9ruzRvFFId2fF8cxs0fefd8vnyvU2sX1odL9Dj8nQppbv3lDS8C79EI\"}
```

5. Thay thế nội dung của file `encrypted_payload.txt` bằng value vừa copy ở bước 4

6. Chạy lệnh `node decrypt-payload.js`

7. Mở file `decrypted.json`, sửa `false` thành `true` ở những item mình muốn đánh trúng

8. Chạy lệnh `node sign.js`

9. Copy hết nội dung trong file `signed_result.json`
Ví dụ:
```
{"payload":{"gameId":22,"selectedPositions":[{"id":7,"score":0.6,"symbolType":"PHANTOM","isSelected":false},{"id":2,"score":3.9,"symbolType":"VAMPIRE","isSelected":true},{"id":3,"score":4.1,"symbolType":"PHANTOM","isSelected":false},{"id":8,"score":0.4,"symbolType":"PHANTOM","isSelected":false},{"id":5,"score":2.1,"symbolType":"PHANTOM","isSelected":false},{"id":4,"score":0.2,"symbolType":"GHOST","isSelected":false},{"id":1,"score":0,"symbolType":"BOMB","isSelected":false},{"id":6,"score":0.6,"symbolType":"GHOST","isSelected":false},{"id":9,"score":0,"symbolType":"BOMB","isSelected":false},{"id":15,"score":0.2,"symbolType":"GHOST","isSelected":false},{"id":16,"score":0.2,"symbolType":"PHANTOM","isSelected":false},{"id":10,"score":6,"symbolType":"VAMPIRE","isSelected":false},{"id":14,"score":0.1,"symbolType":"PHANTOM","isSelected":false},{"id":11,"score":0.5,"symbolType":"GHOST","isSelected":false},{"id":12,"score":4.8,"symbolType":"PHANTOM","isSelected":false},{"id":13,"score":0.1,"symbolType":"PUMPKIN","isSelected":false},{"id":23,"score":0.1,"symbolType":"GHOST","isSelected":false},{"id":20,"score":0.2,"symbolType":"PUMPKIN","isSelected":false},{"id":24,"score":0.2,"symbolType":"PHANTOM","isSelected":false},{"id":21,"score":0.1,"symbolType":"PHANTOM","isSelected":false},{"id":19,"score":3.5,"symbolType":"VAMPIRE","isSelected":false},{"id":18,"score":0,"symbolType":"BOMB","isSelected":false},{"id":22,"score":0.1,"symbolType":"PUMPKIN","isSelected":false},{"id":17,"score":0,"symbolType":"BOMB","isSelected":true}]},"signature":"dvoIXHg2rD3Pnz7DlYKp4EJNnN2gZUibU0ECrQAQIUGF6tSasaAAWAcK1AlltG4j8fobawzIb/kgd22nun4rQTEgMLrJoxWCVUG6IEBgtKc/HGJC/LkhGy8VA84/ntngUEE2uRlsdHBcmEF7airAPlBY5YdMwWV23WZ2/wR1sH+F8J/xYXZg+4RXzR6OZ3QQL0K0+q/wB3/ptkZSl02ad2ORYhALyxd7/XmYAMyQzvoa6gzM1S92svu7zgYBTA1HyXUrjBako+hW7f1lS7g6MVMPDmRnXkUIl4XxKuXoYCjWk6P1qP+GUjuKYVxIzzhSMyktG0NonFYPOzQQ1lfOOQ=="}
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
      "finalScore": 3.9
    }
  },
  "timestamp": "2026-10-14T11:13:01.379Z"
}
```
