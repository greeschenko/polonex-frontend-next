package main

import (
	"encoding/json"
	"fmt"
	"io/ioutil"
	"log"
	"net/http"
	"strings"
)

func main() {
	var (
		url  = "https://procedure-sandbox.prozorro.sale/api/legal_names"
		urldgf  = "https://dgf-procedure-sandbox.prozorro.sale/api/legal_names"
		resp = doRequest(url, "GET", "")
		respdgf = doRequest(urldgf, "GET", "")
		list []string
		listdgf []string
		data = make(map[string]interface{})
	)

	if resp.StatusCode != 201 && resp.StatusCode != 200 {
		body, err := ioutil.ReadAll(resp.Body)
		if err != nil {
			log.Fatal(err)
		}
		log.Fatal(string(body))
		defer resp.Body.Close()
	} else {
		body, err := ioutil.ReadAll(resp.Body)
		if err != nil {
			log.Fatal(err)
		}
		json.Unmarshal([]byte(body), &list)

        log.Println(list)

		defer resp.Body.Close()
	}

	if respdgf.StatusCode != 201 && respdgf.StatusCode != 200 {
		body, err := ioutil.ReadAll(respdgf.Body)
		if err != nil {
			log.Fatal(err)
		}
		log.Fatal(string(body))
		defer resp.Body.Close()
	} else {
		body, err := ioutil.ReadAll(respdgf.Body)
		if err != nil {
			log.Fatal(err)
		}
		json.Unmarshal([]byte(body), &listdgf)

        log.Println(listdgf)

		defer resp.Body.Close()
	}

	for _, v := range list {
		fmt.Println(v)
		resp = doRequest("https://procedure-sandbox.prozorro.sale/api/legal_names/"+v, "GET", "")

		if resp.StatusCode != 201 && resp.StatusCode != 200 {
			body, err := ioutil.ReadAll(resp.Body)
			if err != nil {
				log.Fatal(err)
			}
			log.Fatal(string(body))
			defer resp.Body.Close()
		} else {
			var page interface{}
			body, err := ioutil.ReadAll(resp.Body)
			if err != nil {
				log.Fatal(err)
			}
			json.Unmarshal([]byte(body), &page)

			defer resp.Body.Close()

			data[v] = page
		}
	}

	for _, v := range listdgf {
		fmt.Println(v)
		resp = doRequest("https://dgf-procedure-sandbox.prozorro.sale/api/legal_names/"+v, "GET", "")

		if resp.StatusCode != 201 && resp.StatusCode != 200 {
			body, err := ioutil.ReadAll(resp.Body)
			if err != nil {
				log.Fatal(err)
			}
			log.Fatal(string(body))
			defer resp.Body.Close()
		} else {
			var page interface{}
			body, err := ioutil.ReadAll(resp.Body)
			if err != nil {
				log.Fatal(err)
			}
			json.Unmarshal([]byte(body), &page)

			defer resp.Body.Close()

			data[v] = page
		}
	}

	resJson, err1 := json.MarshalIndent(data, " ", " ")
	if err1 != nil {
		log.Fatal(err1)
	}

	_ = ioutil.WriteFile("procedures.json", resJson, 0644)

    fmt.Println("DONE!!!")
}

func doRequest(url, proto, userJson string) *http.Response {
	reader := strings.NewReader(userJson)
	request, err := http.NewRequest(proto, url, reader)

	//request.Header.Set("Authorization", Apitoken)

	resp, err := http.DefaultClient.Do(request)

	if err != nil {
		log.Fatal(err)
	}

	//fmt.Println("REQUEST", url, proto, resp.StatusCode, "RESP HEADER \r\n", resp.Header, "REQ HEADER\r\n", request.Header, userJson)

	return resp
}
